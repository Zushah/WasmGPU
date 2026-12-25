/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

let serial = Math.floor(Math.random() * 0x80000000);

const makeWGSL = () => {
    const seed = ++serial, steps = Array.from({ length: 64 }, (_, index) => `x = (x ^ (x >> ${index % 15 + 1}u)) * ${2 * index + 3}u + ${seed}u;`).join("\n");
    return `@group(0) @binding(0) var<storage, read_write> value: array<u32>;
    @compute @workgroup_size(64)
    fn main(@builtin(global_invocation_id) id: vec3<u32>) {
        var x = value[id.x] + ${seed}u;
        ${steps}
        value[id.x] = x;
    }`;
};

export default {
    name: "compute-create-pipeline-latency",
    subsystem: "compute",
    type: "latency",
    unit: "ms",
    description: "Latency of an empty GPU submission while Compute.createPipeline compiles pipelines with unique shaders, excluding the compile time itself.",
    sizes: { quick: [1, 8], full: [1, 8, 32] },
    samples: { quick: 15, full: 20 },
    maximumRepetitions: 1,
    gpu: false,
    setup() {
        return { pending: [] };
    },
    async run(state, { compute, device, queue }, size) {
        for (let i = 0; i < size; i++) state.pending.push(compute.createPipeline({ label: "bench:createPipeline", code: makeWGSL() }));
        queue.submit([device.createCommandEncoder().finish()]);
        await queue.onSubmittedWorkDone();
    },
    async afterSample(state) { await Promise.all(state.pending.splice(0)); },
    operations() { return 1; },
    workload(size) { return { pipelines: size, uniqueShaders: true }; },
    async teardown(state) { await Promise.allSettled(state.pending.splice(0)); }
};
