/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { controllerMetadata, createBenchmarkPage, launchBenchmarkBrowser } from "./browser-launcher.js";
import { isReportsCheckout, readProvenance, registerRelease } from "./git.js";
import { summarize } from "./stats.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const MACHINE_PATH = resolve(ROOT, "benchmarks/machine.local.json");
const REPORTS_DIR = resolve(ROOT, "benchmarks/reports");
const validSubsystems = new Set(["math", "objects", "compute", "scaling", "gltf", "interop", "render", "interact"]);
const SAMPLING = {
    quick: { rounds: 1, samplesPerRound: 5, warmupIterations: 2, warmupMinimumMilliseconds: 100, minimumMeasurementMilliseconds: 25 },
    full: { rounds: 3, samplesPerRound: 6, warmupIterations: 3, warmupMinimumMilliseconds: 150, minimumMeasurementMilliseconds: 50 }
};
const args = process.argv.slice(2);
const unknown = args.filter((arg) => arg.startsWith("--") && arg !== "--full" && arg !== "--tracked" && arg !== "--plots" && arg !== "--allow-fallback" && arg !== "--linux-browser" && !arg.startsWith("--subsystem=") && !arg.startsWith("--benchmark=") && !arg.startsWith("--windows-browser="));
if (unknown.length) throw new Error(`Unknown benchmark option: ${unknown[0]}. Supported options are --full, --tracked, --plots, --allow-fallback, --linux-browser, --windows-browser=<path>, --subsystem=<name>, and --benchmark=<name>.`);
const mode = args.includes("--full") ? "full" : "quick";
const tracked = args.includes("--tracked");
const plots = args.includes("--plots");
const allowFallback = args.includes("--allow-fallback");
const linuxBrowser = args.includes("--linux-browser");
const windowsBrowserArguments = args.filter((arg) => arg.startsWith("--windows-browser=")).map((arg) => arg.slice("--windows-browser=".length));
if (windowsBrowserArguments.length > 1) throw new Error("--windows-browser may be specified only once.");
const windowsBrowser = windowsBrowserArguments[0];
if (tracked && allowFallback) throw new Error("--tracked cannot be combined with --allow-fallback. Archival reports require a native hardware WebGPU adapter.");
const requested = args.filter((arg) => arg.startsWith("--subsystem=")).map((arg) => arg.slice(12));
if (requested.some((name) => !validSubsystems.has(name))) throw new Error(`Unknown benchmark subsystem: ${requested.find((name) => !validSubsystems.has(name))}`);
const selected = requested.length ? requested : [...validSubsystems];
const requestedBenchmarks = [...new Set(args.filter((arg) => arg.startsWith("--benchmark=")).map((arg) => arg.slice(12)))];
if (requestedBenchmarks.length) {
    const { benchmarks } = await import("../manifest.js");
    const available = benchmarks.filter((definition) => selected.includes(definition.subsystem)).map((definition) => definition.name);
    const invalid = requestedBenchmarks.find((name) => !available.includes(name));
    if (invalid !== undefined) throw new Error(`Unknown benchmark${requested.length ? ` in the selected subsystems (${selected.join(", ")})` : ""}: ${invalid}. Valid names are ${available.join(", ")}.`);
}
const benchmarkNames = requestedBenchmarks.length ? requestedBenchmarks : null;
const sampling = { ...SAMPLING[mode], frameTiming: "pipelined" };
if (!existsSync(MACHINE_PATH)) throw new Error("Missing benchmarks/machine.local.json. Copy benchmarks/machine.example.json and fill in every field before benchmarking.");
const machine = JSON.parse(readFileSync(MACHINE_PATH, "utf8"));
for (const field of ["label", "hostOS", "environment", "cpu", "gpu", "ram", "storage"]) if (typeof machine[field] !== "string" || !machine[field].trim()) throw new Error(`benchmarks/machine.local.json is incomplete: '${field}' must be a non-empty string.`);
if (!existsSync(resolve(ROOT, "release/WasmGPU.js"))) throw new Error("Missing release/WasmGPU.js. Run 'npm run build' before benchmarking.");

const provenance = readProvenance(ROOT);
const warnings = [];
if (tracked) {
    if (!provenance) warnings.push("Git is unavailable, so this report will not record the measured commit.");
    if (provenance?.dirty) warnings.push(`The working tree has uncommitted changes outside ./release/ and ./wasm/, so this report does not exactly measure ${provenance.commit.slice(0, 7)}.`);
    if (provenance?.onOriginMain === false) warnings.push(`${provenance.commit.slice(0, 7)} is not on origin/main as of the last fetch, so the report's commit link will not resolve until it is pushed.`);
    if (!isReportsCheckout(REPORTS_DIR)) warnings.push("./benchmarks/reports/ is not the benchmarks branch checkout, so this report cannot be committed there. See benchmarks/README.md to set it up.");
}
const warn = () => { for (const warning of warnings) console.warn(`Warning: ${warning}`); };
warn();

const stamp = new Date();
const elapsedMinutes = () => ((Date.now() - stamp.getTime()) / 60_000).toFixed(1);
const date = stamp.toLocaleDateString("en-CA");
const time = stamp.toLocaleTimeString("en-GB", { hour12: false }).replaceAll(":", "-");
const folder = `${date.replaceAll("-", "/")}/${time}`;
const runDir = resolve(REPORTS_DIR, folder);
const logsDir = resolve(runDir, "logs");
const artifactMarker = tracked ? ".bench" : ".bench.local";
const port = 4280 + Math.floor(Math.random() * 500);
const server = spawn(process.execPath, [resolve(ROOT, "scripts/serve-tests.js"), "--port", String(port), "--cross-origin-isolated"], { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
const serverReady = new Promise((resolveReady, reject) => {
    const timer = setTimeout(() => reject(new Error("Timed out starting benchmark server.")), 30_000);
    server.stdout.on("data", (chunk) => { if (String(chunk).includes("http://")) { clearTimeout(timer); resolveReady(); } });
    server.stderr.on("data", (chunk) => process.stderr.write(chunk));
    server.on("exit", (code) => reject(new Error(`Benchmark server exited early (${code}).`)));
});

const median = (values) => summarize(values).median;
const relativeIQR = (statistics) => (statistics.p75 - statistics.p25) / statistics.median;
const drift = (samples) => {
    const half = Math.floor(samples.length / 2);
    return half ? Math.abs(median(samples.slice(-half)) - median(samples.slice(0, half))) / median(samples) : 0;
};
const outliers = (samples, center) => {
    const deviation = median(samples.map((value) => Math.abs(value - center)));
    return deviation === 0 ? [] : samples.flatMap((value, index) => Math.abs(0.6745 * (value - center) / deviation) > 3.5 ? [index] : []);
};
const adapterIdentity = ({ runtime: { adapter } }) => [adapter.vendor, adapter.architecture, adapter.description].join(" | ");

const poolCase = (roundCases) => {
    const [first] = roundCases;
    const concat = (key) => roundCases.flatMap((benchmarkCase) => benchmarkCase[key]);
    const primarySamples = concat("primarySamples"), milliseconds = concat("milliseconds");
    const statistics = summarize(primarySamples);
    const gpu = roundCases.some((benchmarkCase) => benchmarkCase.gpuPrimarySamples);
    const gpuConcat = (key) => roundCases.flatMap((benchmarkCase) => benchmarkCase[key] ?? benchmarkCase.milliseconds.map(() => null));
    const gpuPrimarySamples = gpu ? gpuConcat("gpuPrimarySamples") : [];
    const gpuValues = gpuPrimarySamples.filter((value) => value !== null);
    const gpuStatistics = gpuValues.length ? summarize(gpuValues) : null;
    const latency = first.operationMilliseconds !== undefined, submits = latency ? concat("submitMilliseconds") : [];
    const roundSamples = roundCases.map((benchmarkCase) => benchmarkCase.primarySamples), roundMedians = roundSamples.map(median);
    return {
        size: first.size,
        workload: first.workload,
        minimumMeasurementMilliseconds: first.minimumMeasurementMilliseconds,
        repetitions: concat("repetitions"),
        milliseconds,
        primarySamples,
        statistics,
        millisecondsStatistics: summarize(milliseconds),
        ...(gpu ? { gpuMilliseconds: gpuConcat("gpuMilliseconds"), gpuPrimarySamples } : {}),
        gpuStatistics,
        operationStatistics: latency ? summarize(concat("operationMilliseconds")) : null,
        submitStatistics: submits.length ? summarize(submits) : null,
        rounds: roundCases.map((benchmarkCase, index) => {
            const gpuRound = benchmarkCase.gpuPrimarySamples?.filter((value) => value !== null) ?? [];
            return { median: roundMedians[index], gpuMedian: gpuRound.length ? median(gpuRound) : null, samples: benchmarkCase.primarySamples.length, repetitions: benchmarkCase.repetitions[0], warmup: benchmarkCase.warmup };
        }),
        noise: {
            relativeIQR: relativeIQR(statistics),
            gpuRelativeIQR: gpuStatistics ? relativeIQR(gpuStatistics) : null,
            outliers: outliers(primarySamples, statistics.median),
            maximumDrift: Math.max(...roundSamples.map(drift)),
            roundSpread: roundMedians.length > 1 ? (Math.max(...roundMedians) - Math.min(...roundMedians)) / statistics.median : 0
        }
    };
};

const poolRounds = (rounds) => rounds[0].results.map((result, resultIndex) => ({
    ...result,
    cases: result.cases.map((benchmarkCase, caseIndex) => {
        const label = `${result.subsystem}/${result.name} (size ${benchmarkCase.size})`;
        const roundCases = rounds.map((round) => round.results[resultIndex]?.cases[caseIndex]);
        if (roundCases.some((roundCase, index) => rounds[index].results[resultIndex].name !== result.name || roundCase?.size !== benchmarkCase.size)) throw new Error(`${label}: rounds did not run the same benchmarks in the same order.`);
        try { return poolCase(roundCases); }
        catch (error) { throw new Error(`${label}: ${error.message}`); }
    })
}));

let browserSession;
try {
    await serverReady;
    browserSession = await launchBenchmarkBrowser({ linuxBrowser, windowsBrowser });
    const canUseColor = process.env.FORCE_COLOR !== "0" && (process.stdout.isTTY || !process.env.NO_COLOR), green = canUseColor ? "\x1b[32m" : "", reset = canUseColor ? "\x1b[0m" : "";
    const pad = (value) => String(value).padStart(2, "0");
    const rounds = [];
    for (let round = 1; round <= sampling.rounds; round++) {
        const page = await createBenchmarkPage(browserSession);
        try {
            await page.exposeFunction("__wasmgpuBenchmarkProgress", ({ index, total, subsystem, name, elapsedMilliseconds, devices, submissions }) => {
                console.log(`${green}[bench:r${round}/${sampling.rounds}:${pad(index)}/${pad(total)}:${subsystem}/${name}] done in ${Math.round(elapsedMilliseconds)}ms, devices=${devices}, submissions=${submissions} (${elapsedMinutes()} min elapsed)${reset}`);
            });
            await page.goto(`http://127.0.0.1:${port}/benchmarks/harness/index.html`);
            const output = await page.evaluate(async ({ mode, selected, benchmarkNames, sampling, allowFallback }) => {
                const manifest = await import("/benchmarks/manifest.js");
                const harness = await import("/benchmarks/harness/browser.js");
                return harness.runBenchmarks({
                    definitions: manifest.benchmarks.filter((item) => selected.includes(item.subsystem) && (!benchmarkNames || benchmarkNames.includes(item.name))),
                    mode, sampling, allowFallback, onProgress: (progress) => globalThis.__wasmgpuBenchmarkProgress(progress)
                });
            }, { mode, selected, benchmarkNames, sampling, allowFallback });
            for (const warning of output.warnings) console.warn(`Warning: round ${round}: ${warning}`);
            if (rounds.length && adapterIdentity(output) !== adapterIdentity(rounds[0])) throw new Error(`The WebGPU adapter changed between rounds (${adapterIdentity(rounds[0])} in round 1, ${adapterIdentity(output)} in round ${round}).`);
            rounds.push(output);
        } finally { await page.close().catch(() => {}); }
    }
    const [firstRound] = rounds;
    if (tracked && !firstRound.runtime.adapter.isNativeAdapter) throw new Error("Tracked reports require a native hardware WebGPU adapter; the selected adapter is software/fallback.");
    const results = poolRounds(rounds);
    mkdirSync(logsDir, { recursive: true });
    const manifest = {
        schemaVersion: 2,
        timestamp: stamp.toISOString(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        mode,
        subsystems: selected,
        benchmarks: benchmarkNames,
        tracked,
        git: provenance,
        machine,
        node: process.version,
        controller: controllerMetadata(),
        browser: { ...browserSession.metadata, version: browserSession.browser.version() },
        ...firstRound.runtime,
        timing: { crossOriginIsolated: rounds.every((round) => round.timing.crossOriginIsolated), clockResolutionMilliseconds: Math.max(...rounds.map((round) => round.timing.clockResolutionMilliseconds)) },
        gpuTiming: rounds.every((round) => round.gpuTiming.available) ? { available: true, inferredResolutionMilliseconds: rounds.every((round) => round.gpuTiming.inferredResolutionMilliseconds === 0.1) ? 0.1 : null } : { available: false },
        sampling: { rounds: sampling.rounds, samplesPerRound: sampling.samplesPerRound, warmupMinimumMilliseconds: sampling.warmupMinimumMilliseconds, minimumMeasurementMilliseconds: sampling.minimumMeasurementMilliseconds, frameTiming: sampling.frameTiming },
        completionProbe: rounds.map((round) => round.completionProbe),
        durationSeconds: Math.round((Date.now() - stamp.getTime()) / 100) / 10
    };
    writeFileSync(resolve(logsDir, `run${artifactMarker}.json`), `${JSON.stringify(manifest)}\n`);
    for (const result of results) writeFileSync(resolve(logsDir, `${result.subsystem}-${result.name}${artifactMarker}.json`), `${JSON.stringify(result)}\n`);
    console.log(`WasmGPU ${mode} benchmarks (${results.length} benchmarks, ${sampling.rounds} round${sampling.rounds === 1 ? "" : "s"})`);
    for (const result of results) for (const benchmarkCase of result.cases) console.log(`${result.subsystem}/${result.name} n=${benchmarkCase.size}: ${benchmarkCase.statistics.median.toFixed(3)} ${result.unit}`);
    console.log(`Logs: ${logsDir}`);
    const analysis = spawn("python", [resolve(ROOT, "benchmarks/analysis/report.py"), runDir, ...(plots ? ["--plots"] : [])], { cwd: ROOT, stdio: "inherit" });
    const analysisCode = await new Promise((resolveCode) => analysis.on("exit", resolveCode));
    const analysisCommand = `python benchmarks/analysis/report.py benchmarks/reports/${folder}${plots ? " --plots" : ""}`;
    if (analysisCode !== 0) console.warn(plots ? `Benchmark JSON is complete, but Python summary/plot generation failed. The summary needs only Python, and plots also need NumPy and Matplotlib. Run 'python -m pip install numpy matplotlib' and run '${analysisCommand}'.` : `Benchmark JSON is complete, but Python summary generation failed. The summary needs only Python. Run '${analysisCommand}'.`);
    if (tracked && provenance?.release) {
        const { path, previous } = registerRelease(REPORTS_DIR, provenance.release, folder);
        console.log(`Registered ${provenance.release} as ${folder} in ${path}.`);
        if (previous) console.log(`Note: ${provenance.release} was registered as ${previous} before, and that entry was overwritten.`);
    }
    if (tracked) {
        warn();
        if (provenance) console.log(`Commit and push this report on the benchmarks branch:\n\ngit -C benchmarks/reports add -A\ngit log -1 --format=%B ${provenance.commit} | git -C benchmarks/reports commit -F -\ngit -C benchmarks/reports push origin benchmarks\n`);
    }
    console.log(`Total duration: ${elapsedMinutes()} min`);
} finally { try { await browserSession?.close(); } finally { server.kill("SIGTERM"); } }
