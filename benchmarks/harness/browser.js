/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import * as WasmGPU from "../../release/WasmGPU.js";
import { summarize } from "./stats.js";

const now = () => performance.now();
const benchmarkTypes = new Set(["micro", "throughput", "latency", "frame", "e2e"]);
const latencyTypes = new Set(["latency", "frame", "e2e"]);
const frameTimings = new Set(["serialized", "pipelined"]);
const softwareAdapterPattern = /swiftshader|llvmpipe|lavapipe|software|warp/i;
const MAXIMUM_CLOCK_RESOLUTION_MILLISECONDS = 0.02;
const PROBE_ITERATIONS = 200, PROBE_BIN_MILLISECONDS = 0.25, PROBE_BINS = 40;
const MAXIMUM_GPU_TIMING_NULL_SHARE = 0.1;

const installWebGPUMonitor = () => {
    const counts = { devices: 0, submissions: 0, lastSubmitAt: -Infinity };
    const wrappedAdapters = new WeakSet(), wrappedQueues = new WeakSet();
    const requestAdapter = navigator.gpu.requestAdapter.bind(navigator.gpu);
    navigator.gpu.requestAdapter = async (...adapterArguments) => {
        const adapter = await requestAdapter(...adapterArguments);
        if (!adapter || wrappedAdapters.has(adapter)) return adapter;
        wrappedAdapters.add(adapter);
        const requestDevice = adapter.requestDevice.bind(adapter);
        adapter.requestDevice = async (...deviceArguments) => {
            const device = await requestDevice(...deviceArguments);
            counts.devices++;
            const queue = device.queue;
            if (!wrappedQueues.has(queue)) {
                wrappedQueues.add(queue);
                const submit = queue.submit.bind(queue);
                queue.submit = (...submitArguments) => {
                    const result = submit(...submitArguments);
                    counts.submissions++;
                    counts.lastSubmitAt = now();
                    return result;
                };
            }
            return device;
        };
        return adapter;
    };
    return counts;
};

const adapterMetadata = (adapter) => {
    const info = adapter.info ?? {};
    const metadata = {
        vendor: info.vendor ?? null,
        architecture: info.architecture ?? null,
        device: info.device ?? null,
        description: info.description ?? null,
        isFallbackAdapter: info.isFallbackAdapter ?? null
    };
    const identity = Object.values(metadata).filter((value) => typeof value === "string").join(" ");
    metadata.isSoftwareAdapter = metadata.isFallbackAdapter === true || softwareAdapterPattern.test(identity);
    metadata.isNativeAdapter = metadata.isFallbackAdapter === false && !metadata.isSoftwareAdapter;
    return metadata;
};

const measureClockResolution = () => {
    let previous = now(), smallest = Infinity;
    const end = previous + 20;
    while (previous < end) {
        const current = now();
        if (current !== previous) { smallest = Math.min(smallest, current - previous); previous = current; }
    }
    return Math.round(smallest * 1e6) / 1e6;
};

const measureCompletionProbe = async (device) => {
    const buffer = device.createBuffer({ size: 4, usage: GPUBufferUsage.COPY_DST });
    const samples = [];
    try {
        for (let i = 0; i < PROBE_ITERATIONS; i++) {
            const start = now();
            const encoder = device.createCommandEncoder();
            encoder.clearBuffer(buffer);
            device.queue.submit([encoder.finish()]);
            await device.queue.onSubmittedWorkDone();
            samples.push(now() - start);
        }
    } finally { buffer.destroy(); }
    const counts = new Array(PROBE_BINS).fill(0);
    let overflow = 0;
    for (const sample of samples) {
        const bin = Math.floor(sample / PROBE_BIN_MILLISECONDS);
        if (bin < PROBE_BINS) counts[bin]++;
        else overflow++;
    }
    return { ...summarize(samples), histogram: { binMilliseconds: PROBE_BIN_MILLISECONDS, counts, overflow }, samples };
};

const createGPUTimer = (device) => {
    if (!device.features.has("timestamp-query")) return null;
    const querySet = device.createQuerySet({ type: "timestamp", count: 2 });
    const resolveBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
    const readbackBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
    let timestamps = 0, coarse = true;
    const mark = (timestampWrites, resolve) => {
        const encoder = device.createCommandEncoder();
        encoder.beginComputePass({ timestampWrites }).end();
        if (resolve) {
            encoder.resolveQuerySet(querySet, 0, 2, resolveBuffer, 0);
            encoder.copyBufferToBuffer(resolveBuffer, 0, readbackBuffer, 0, 16);
        }
        device.queue.submit([encoder.finish()]);
    };
    return {
        begin() { mark({ querySet, beginningOfPassWriteIndex: 0 }, false); },
        end() { mark({ querySet, endOfPassWriteIndex: 1 }, true); },
        async read() {
            await readbackBuffer.mapAsync(GPUMapMode.READ);
            const [start, end] = new BigUint64Array(readbackBuffer.getMappedRange().slice(0));
            readbackBuffer.unmap();
            if (start === 0n || end === 0n) return null;
            timestamps += 2;
            if (start % 100_000n !== 0n || end % 100_000n !== 0n) coarse = false;
            return end > start ? Number(end - start) / 1e6 : null;
        },
        resolution() { return timestamps && coarse ? 0.1 : null; },
        destroy() { querySet.destroy(); resolveBuffer.destroy(); readbackBuffer.destroy(); }
    };
};

const measureBatch = async (definition, state, context, size, repetitions, { pipelined, monitor, gpuTimer = null, timings = null }) => {
    const serialComplete = definition.complete && !pipelined;
    const start = now();
    gpuTimer?.begin();
    if (timings) {
        for (let repeat = 0; repeat < repetitions; repeat++) {
            const operationStart = now(), submissions = monitor.submissions;
            await definition.run(state, context, size);
            if (serialComplete) await definition.complete(state, context, size);
            timings.operations[timings.at] = now() - operationStart;
            timings.submits[timings.at++] = monitor.submissions > submissions ? monitor.lastSubmitAt - operationStart : NaN;
        }
    } else {
        for (let repeat = 0; repeat < repetitions; repeat++) {
            await definition.run(state, context, size);
            if (serialComplete) await definition.complete(state, context, size);
        }
    }
    if (definition.complete && pipelined) await definition.complete(state, context, size);
    gpuTimer?.end();
    if (definition.gpu) await context.device.queue.onSubmittedWorkDone();
    return now() - start;
};

export const runBenchmarks = async ({ definitions, mode, sampling, allowFallback = false, onProgress }) => {
    if (globalThis.crossOriginIsolated !== true) throw new Error("Benchmark page is not cross-origin isolated; timer precision would be 100 µs.");
    const clockResolutionMilliseconds = measureClockResolution();
    if (clockResolutionMilliseconds > MAXIMUM_CLOCK_RESOLUTION_MILLISECONDS) throw new Error(`Benchmark clock resolution is ${clockResolutionMilliseconds} ms, coarser than the required ${MAXIMUM_CLOCK_RESOLUTION_MILLISECONDS} ms.`);
    if (!frameTimings.has(sampling.frameTiming)) throw new Error(`Invalid frame timing: ${sampling.frameTiming}`);
    if (!navigator.gpu) throw new Error("WebGPU is unavailable in the benchmark browser.");
    const monitor = installWebGPUMonitor();
    await WasmGPU.initWebAssembly(new URL("../../release/", import.meta.url).toString());
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance", forceFallbackAdapter: false });
    if (!adapter) throw new Error("No native WebGPU adapter was available. Software/fallback adapters are not accepted by default.");
    const adapterInfo = adapterMetadata(adapter);
    if (!adapterInfo.isNativeAdapter && !allowFallback) throw new Error("A native hardware WebGPU adapter could not be verified. Fallback, software, and unidentified adapters are rejected. Use --allow-fallback only for local harness diagnostics, never tracked performance results.");
    const device = await adapter.requestDevice({ requiredFeatures: adapter.features.has("timestamp-query") ? ["timestamp-query"] : [] });
    const deviceErrors = [];
    device.addEventListener("uncapturederror", (event) => deviceErrors.push(event.error?.message ?? String(event.error)));
    let unexpectedLoss = null;
    device.lost.then((info) => { if (info.reason !== "destroyed") unexpectedLoss = `${info.reason}: ${info.message}`; });
    const compute = new WasmGPU.Compute(device, device.queue);
    const context = { WasmGPU, adapter, device, queue: device.queue, compute };
    const gpuTimer = createGPUTimer(device);
    const pipelined = sampling.frameTiming === "pipelined";
    const results = [], warnings = [];
    try {
        const completionProbeStart = await measureCompletionProbe(device);
        if (gpuTimer) { gpuTimer.begin(); gpuTimer.end(); await device.queue.onSubmittedWorkDone(); await gpuTimer.read(); }
        for (let definitionIndex = 0; definitionIndex < definitions.length; definitionIndex++) {
            const definition = definitions[definitionIndex], benchmarkStart = now(), devicesAtStart = monitor.devices, submissionsAtStart = monitor.submissions;
            if (!benchmarkTypes.has(definition.type)) throw new Error(`Invalid benchmark type for ${definition.name}: ${definition.type}`);
            const latency = latencyTypes.has(definition.type);
            const sizes = definition.sizes[mode];
            const cases = [];
            for (const size of sizes) {
                const state = await definition.setup(context, size, mode);
                try {
                    const warmupIterations = definition.warmup?.[mode] ?? sampling.warmupIterations;
                    const sampleCount = definition.samples?.[mode] ?? sampling.samplesPerRound;
                    const warmupStart = now();
                    let warmupCount = 0, steadyStart = warmupStart;
                    while (warmupCount < warmupIterations || now() - steadyStart < sampling.warmupMinimumMilliseconds) {
                        await definition.run(state, context, size);
                        if (definition.complete) await definition.complete(state, context, size);
                        if (definition.gpu) await device.queue.onSubmittedWorkDone();
                        await definition.afterSample?.(state, context);
                        if (++warmupCount === 1) steadyStart = now();
                    }
                    const warmup = { iterations: warmupCount, milliseconds: now() - warmupStart };
                    const maximumRepetitions = definition.maximumRepetitions ?? 65_536;
                    const minimumMeasurementMilliseconds = maximumRepetitions === 1 ? null : definition.minimumMeasurementMilliseconds?.[mode] ?? sampling.minimumMeasurementMilliseconds;
                    let repetitions = 1;
                    if (maximumRepetitions !== 1) {
                        let calibrationMilliseconds = await measureBatch(definition, state, context, size, repetitions, { pipelined, monitor });
                        await definition.afterSample?.(state, context);
                        while (calibrationMilliseconds < minimumMeasurementMilliseconds && repetitions < maximumRepetitions) {
                            repetitions = Math.min(maximumRepetitions, repetitions * 2);
                            calibrationMilliseconds = await measureBatch(definition, state, context, size, repetitions, { pipelined, monitor });
                            await definition.afterSample?.(state, context);
                        }
                    }
                    const timer = definition.gpu ? gpuTimer : null;
                    const timings = latency ? { operations: new Float64Array(sampleCount * repetitions), submits: new Float64Array(sampleCount * repetitions), at: 0 } : null;
                    const milliseconds = [], gpuMilliseconds = [];
                    for (let i = 0; i < sampleCount; i++) {
                        milliseconds.push(await measureBatch(definition, state, context, size, repetitions, { pipelined, monitor, gpuTimer: timer, timings }));
                        if (timer) gpuMilliseconds.push(await timer.read());
                        await definition.afterSample?.(state, context);
                    }
                    const operations = definition.operations(size, state);
                    const primary = (ms) => latency ? ms / repetitions : (operations * repetitions) / (ms / 1000);
                    const benchmarkCase = {
                        size,
                        workload: definition.workload(size, state),
                        minimumMeasurementMilliseconds,
                        repetitions: milliseconds.map(() => repetitions),
                        milliseconds,
                        primarySamples: milliseconds.map(primary),
                        warmup
                    };
                    if (timer) {
                        const missing = gpuMilliseconds.filter((value) => value === null).length;
                        if (missing > MAXIMUM_GPU_TIMING_NULL_SHARE * sampleCount) warnings.push(`${definition.subsystem}/${definition.name} (size ${size}): GPU timing dropped, because ${missing} of ${sampleCount} samples had no valid timestamps.`);
                        else {
                            benchmarkCase.gpuMilliseconds = gpuMilliseconds;
                            benchmarkCase.gpuPrimarySamples = gpuMilliseconds.map((value) => value === null ? null : primary(value));
                        }
                    }
                    if (timings) {
                        benchmarkCase.operationMilliseconds = Array.from(timings.operations);
                        benchmarkCase.submitMilliseconds = Array.from(timings.submits).filter(Number.isFinite);
                    }
                    cases.push(benchmarkCase);
                } finally { await definition.teardown?.(state, context); }
            }
            results.push({
                name: definition.name,
                subsystem: definition.subsystem,
                type: definition.type,
                unit: definition.unit,
                description: definition.description,
                mode, cases
            });
            await onProgress?.({
                index: definitionIndex + 1,
                total: definitions.length,
                subsystem: definition.subsystem,
                name: definition.name,
                elapsedMilliseconds: now() - benchmarkStart,
                devices: monitor.devices - devicesAtStart,
                submissions: monitor.submissions - submissionsAtStart
            });
        }
        await device.queue.onSubmittedWorkDone();
        const completionProbeEnd = await measureCompletionProbe(device);
        if (deviceErrors.length) throw new Error(`WebGPU reported errors: ${deviceErrors.join("; ")}`);
        if (unexpectedLoss) throw new Error(`WebGPU device lost: ${unexpectedLoss}`);
        return {
            results, warnings,
            runtime: {
                userAgent: navigator.userAgent,
                adapter: adapterInfo,
                fallbackAllowed: allowFallback,
                features: [...device.features].sort(),
                limits: Object.fromEntries(Object.keys(Object.getPrototypeOf(device.limits)).map((key) => [key, device.limits[key]]).filter(([, value]) => typeof value === "number"))
            },
            timing: { crossOriginIsolated: true, clockResolutionMilliseconds },
            gpuTiming: gpuTimer ? { available: true, inferredResolutionMilliseconds: gpuTimer.resolution() } : { available: false },
            completionProbe: { start: completionProbeStart, end: completionProbeEnd }
        };
    } finally { gpuTimer?.destroy(); compute.destroy(); await device.queue.onSubmittedWorkDone().catch(() => {}); device.destroy(); }
};
