/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { makeF32 } from "../harness/data.js";

const CALLS = 16;

export default {
    name: "kernels-matmul-encoded-f32-throughput",
    subsystem: "compute",
    type: "throughput",
    unit: "GFLOP/s",
    description: "Steady-state tiled square matmul throughput for f32 with 16 calls recorded into one caller-provided encoder and submitted once, separating kernel cost from per-call submission.",
    sizes: { quick: [128, 256], full: [128, 256, 512, 1024] },
    gpu: true,
    setup({ compute }, size) {
        return {
            a: compute.ndarray.fromArray("f32", [size, size], makeF32(size * size), { residency: "gpu" }),
            b: compute.ndarray.fromArray("f32", [size, size], makeF32(size * size), { residency: "gpu" }),
            out: compute.ndarray.empty("f32", { shape: [size, size] }, { residency: "gpu" })
        };
    },
    run(s, { device, compute }) {
        const encoder = device.createCommandEncoder();
        for (let i = 0; i < CALLS; i++) compute.kernels.matmul(s.a, s.b, { out: s.out, encoder });
        device.queue.submit([encoder.finish()]);
    },
    operations(size) { return CALLS * 2 * size * size * size / 1e9; },
    workload(size) { return { m: size, n: size, k: size, callsPerSubmit: CALLS }; },
    teardown(s) { s.a.destroy(); s.b.destroy(); s.out.destroy(); }
};
