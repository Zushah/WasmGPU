# WasmGPU benchmark report

## Environment

- Timestamp: 2026-12-20T20:00:24.197Z
- Commit: [`e861913`](https://github.com/Zushah/WasmGPU/commit/e8619137dfd47ce980407713fff496760533f350)
- Machine: Zushah's PC
- Host OS: Windows 11
- Environment: Ubuntu 24.04 under WSL2
- CPU: Intel Core i5-14400F
- GPU: NVIDIA GeForce RTX 4060
- RAM: 32 GB DDR5
- Storage: 1 TB NVMe
- Controller: wsl / linux / Ubuntu-24.04
- Controller kernel: 6.18.58.1-microsoft-standard-WSL2
- Node: v24.18.0
- Browser: chrome 159.0.8154.113 on windows via cdp
- WebGPU adapter: nvidia / lovelace
- Native adapter: True
- Fallback adapter: False
- Mode: full
- Cross-origin isolated: True
- Clock resolution: 5 µs
- Sampling: 3 rounds × 6 samples, warm-up ≥ 150 ms, batches ≥ 50 ms
- Frame timing: pipelined
- GPU timing: timestamp queries, finer than 0.1 ms
- GPU completion probe: median 0.17 ms, p95 2.92 ms, 18% over 1 ms
- Duration: 13.4 min

## Results

| Benchmark | Size | Median | Mean | p95 |
|---|---:|---:|---:|---:|
| compute/compute-dispatch-batch-throughput | 16 | 3.13e+05 dispatches/s | 3.079e+05 | 3.255e+05 |
| compute/compute-dispatch-batch-throughput | 256 | 1.092e+06 dispatches/s | 1.089e+06 | 1.104e+06 |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.114e+06 dispatches/s | 1.118e+06 | 1.145e+06 |
| compute/cpundarray-index-get-set-throughput | 65,536 | 3.254e+07 operations/s | 3.251e+07 | 3.28e+07 |
| compute/cpundarray-index-get-set-throughput | 262,144 | 3.205e+07 operations/s | 3.205e+07 | 3.239e+07 |
| compute/cpundarray-index-get-set-throughput | 1,048,576 | 3.196e+07 operations/s | 3.193e+07 | 3.215e+07 |
| compute/cpundarray-upload-to-gpu-throughput | 4,194,304 | 2.579e+09 bytes/s | 2.603e+09 | 2.87e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 16,777,216 | 2.606e+09 bytes/s | 2.688e+09 | 2.891e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 33,554,432 | 2.593e+09 bytes/s | 2.679e+09 | 2.889e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 16,777,216 | 5.252e+09 bytes/s | 5.191e+09 | 5.35e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 25,165,824 | 5.154e+09 bytes/s | 5.167e+09 | 5.338e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 33,554,432 | 5.3e+09 bytes/s | 5.264e+09 | 5.381e+09 |
| compute/kernels-add-f32-throughput | 65,536 | 17.89 GB/s | 17.69 | 18.33 |
| compute/kernels-add-f32-throughput | 1,048,576 | 280.8 GB/s | 275.7 | 295.8 |
| compute/kernels-add-f32-throughput | 8,388,608 | 243.8 GB/s | 243.6 | 245.2 |
| compute/kernels-add-f32-throughput | 16,777,216 | 245.5 GB/s | 245.4 | 247.6 |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.204e+09 elements/s | 1.142e+09 | 1.29e+09 |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.907e+10 elements/s | 1.916e+10 | 2.038e+10 |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.241e+10 elements/s | 5.236e+10 | 5.261e+10 |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.353e+10 elements/s | 5.357e+10 | 5.393e+10 |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.202e+09 elements/s | 1.197e+09 | 1.253e+09 |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.9e+10 elements/s | 1.875e+10 | 2e+10 |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.24e+10 elements/s | 5.186e+10 | 5.246e+10 |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.358e+10 elements/s | 5.353e+10 | 5.382e+10 |
| compute/kernels-axpy-f32-throughput | 65,536 | 15.95 GB/s | 15.87 | 16.71 |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 244.7 GB/s | 234.3 | 256.6 |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 243.9 GB/s | 243.9 | 245.1 |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 245.4 GB/s | 244.8 | 248.8 |
| compute/kernels-compact-f32-throughput | 8,388,608 | 7.999e+09 elements/s | 7.978e+09 | 8.085e+09 |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.146e+09 elements/s | 8.128e+09 | 8.205e+09 |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.072e+09 elements/s | 7.125e+09 | 7.33e+09 |
| compute/kernels-compact-u32-throughput | 8,388,608 | 7.999e+09 elements/s | 7.974e+09 | 8.17e+09 |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.141e+09 elements/s | 8.123e+09 | 8.242e+09 |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.077e+09 elements/s | 7.103e+09 | 7.281e+09 |
| compute/kernels-dot-f32-throughput | 65,536 | 1.188e+09 elements/s | 1.175e+09 | 1.26e+09 |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.921e+10 elements/s | 1.869e+10 | 2.016e+10 |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.817e+10 elements/s | 2.818e+10 | 2.839e+10 |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.894e+10 elements/s | 2.895e+10 | 2.913e+10 |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.412e+09 elements/s | 1.409e+09 | 1.462e+09 |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.262e+10 elements/s | 2.255e+10 | 2.35e+10 |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.597e+10 elements/s | 5.603e+10 | 5.647e+10 |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 5.965e+10 elements/s | 5.965e+10 | 6.032e+10 |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.513 GFLOP/s | 5.503 | 5.583 |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 11.01 GFLOP/s | 10.98 | 11.11 |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.72 GFLOP/s | 21.64 | 21.88 |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.25 GFLOP/s | 43.21 | 43.77 |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.41 GFLOP/s | 86.32 | 87.44 |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 141.4 GFLOP/s | 141.3 | 142.1 |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 261.1 GFLOP/s | 261 | 263.4 |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 381.3 GFLOP/s | 382.6 | 388.6 |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 3.976 GFLOP/s | 3.981 | 4.168 |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.61 GFLOP/s | 13.59 | 13.63 |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.64 GFLOP/s | 21.64 | 21.78 |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.6 GFLOP/s | 20.57 | 20.78 |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.93 GFLOP/s | 70.95 | 71.22 |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 134.5 GFLOP/s | 134 | 135.1 |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 259.2 GFLOP/s | 260.4 | 266 |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 364.2 GFLOP/s | 365.4 | 382.4 |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.698 GFLOP/s | 1.696 | 1.706 |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.388 GFLOP/s | 3.386 | 3.414 |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.783 GFLOP/s | 6.759 | 6.832 |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.4 GFLOP/s | 13.43 | 13.6 |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 26.91 GFLOP/s | 26.91 | 27.06 |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.66 GFLOP/s | 44.64 | 44.93 |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 73.21 GFLOP/s | 73.29 | 73.97 |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.7 GFLOP/s | 123 | 125 |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 1.024 GFLOP/s | 1.021 | 1.061 |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.624 GFLOP/s | 3.615 | 3.633 |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.75 GFLOP/s | 6.741 | 6.816 |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.505 GFLOP/s | 7.503 | 7.562 |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.81 GFLOP/s | 19.82 | 19.95 |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.22 GFLOP/s | 37.25 | 37.72 |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.75 GFLOP/s | 70.89 | 73.05 |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 104.7 GFLOP/s | 106 | 114.6 |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7881 GFLOP/s | 0.7874 | 0.7906 |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.568 GFLOP/s | 1.568 | 1.576 |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.123 GFLOP/s | 3.121 | 3.138 |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.242 GFLOP/s | 6.183 | 6.278 |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.49 GFLOP/s | 12.48 | 12.55 |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.55 GFLOP/s | 24.57 | 24.66 |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.43 GFLOP/s | 43.49 | 43.84 |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.04 GFLOP/s | 69.13 | 69.84 |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6626 GFLOP/s | 0.6602 | 0.6705 |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.537 GFLOP/s | 1.541 | 1.556 |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.129 GFLOP/s | 3.123 | 3.139 |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.59 GFLOP/s | 5.591 | 5.618 |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.642 GFLOP/s | 8.653 | 8.816 |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3869 GFLOP/s | 0.3868 | 0.3906 |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2768 GFLOP/s | 0.277 | 0.2796 |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2482 GFLOP/s | 0.2488 | 0.2514 |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4945 GFLOP/s | 0.4951 | 0.4976 |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.9838 GFLOP/s | 0.9863 | 0.9909 |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.966 GFLOP/s | 1.969 | 1.978 |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.94 GFLOP/s | 3.944 | 3.974 |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.808 GFLOP/s | 7.808 | 7.822 |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.18 GFLOP/s | 15.19 | 15.25 |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.43 GFLOP/s | 27.46 | 27.69 |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.1673 GFLOP/s | 0.1664 | 0.1753 |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.4716 GFLOP/s | 0.4641 | 0.4756 |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9865 GFLOP/s | 0.9867 | 0.9934 |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.816 GFLOP/s | 1.82 | 1.833 |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.94 GFLOP/s | 2.943 | 2.962 |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.1187 GFLOP/s | 0.1189 | 0.1204 |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1198 GFLOP/s | 0.1195 | 0.1207 |
| compute/kernels-matmul-c64-throughput | 128 | 340.4 GFLOP/s | 339.8 | 354.4 |
| compute/kernels-matmul-c64-throughput | 256 | 2123 GFLOP/s | 2124 | 2282 |
| compute/kernels-matmul-c64-throughput | 512 | 2950 GFLOP/s | 2944 | 3006 |
| compute/kernels-matmul-c64-throughput | 1,024 | 3039 GFLOP/s | 3028 | 3185 |
| compute/kernels-matmul-c64-throughput | 2,048 | 2951 GFLOP/s | 2949 | 3054 |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 439.1 GFLOP/s | 438.4 | 473 |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1058 GFLOP/s | 1057 | 1064 |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1178 GFLOP/s | 1176 | 1195 |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1204 GFLOP/s | 1198 | 1247 |
| compute/kernels-matmul-f32-throughput | 128 | 83.59 GFLOP/s | 81.45 | 86.01 |
| compute/kernels-matmul-f32-throughput | 256 | 679.4 GFLOP/s | 686.2 | 709.1 |
| compute/kernels-matmul-f32-throughput | 512 | 1163 GFLOP/s | 1162 | 1171 |
| compute/kernels-matmul-f32-throughput | 1,024 | 1230 GFLOP/s | 1227 | 1250 |
| compute/kernels-matmul-f32-throughput | 2,048 | 1225 GFLOP/s | 1221 | 1247 |
| compute/kernels-matmul-f32-throughput | 4,096 | 1173 GFLOP/s | 1169 | 1192 |
| compute/kernels-matmul-u32-throughput | 128 | 84.26 Gops/s | 82.92 | 86.65 |
| compute/kernels-matmul-u32-throughput | 256 | 696.5 Gops/s | 684.9 | 714.5 |
| compute/kernels-matmul-u32-throughput | 512 | 1172 Gops/s | 1173 | 1178 |
| compute/kernels-matmul-u32-throughput | 1,024 | 1257 Gops/s | 1249 | 1266 |
| compute/kernels-matmul-u32-throughput | 2,048 | 1248 Gops/s | 1250 | 1270 |
| compute/kernels-matmul-u32-throughput | 4,096 | 1196 Gops/s | 1198 | 1224 |
| compute/kernels-min-f32-throughput | 65,536 | 1.222e+09 elements/s | 1.218e+09 | 1.292e+09 |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.909e+10 elements/s | 1.861e+10 | 2.024e+10 |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.237e+10 elements/s | 5.237e+10 | 5.241e+10 |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.355e+10 elements/s | 5.355e+10 | 5.38e+10 |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.327e+09 elements/s | 1.297e+09 | 1.401e+09 |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 1.986e+10 elements/s | 1.873e+10 | 2.27e+10 |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.023e+10 elements/s | 1.024e+10 | 1.035e+10 |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.34e+09 elements/s | 1.265e+09 | 1.367e+09 |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.068e+10 elements/s | 2.047e+10 | 2.171e+10 |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.517e+10 elements/s | 5.525e+10 | 5.569e+10 |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.923e+10 elements/s | 5.914e+10 | 5.941e+10 |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.355e+09 elements/s | 1.356e+09 | 1.398e+09 |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.135e+10 elements/s | 2.114e+10 | 2.383e+10 |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.974e+10 elements/s | 2.969e+10 | 2.981e+10 |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.039e+10 elements/s | 3.03e+10 | 3.049e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.17e+09 elements/s | 1.146e+09 | 1.24e+09 |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.881e+10 elements/s | 1.844e+10 | 1.97e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.511e+10 elements/s | 1.514e+10 | 1.528e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.529e+10 elements/s | 1.528e+10 | 1.535e+10 |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 2.832e+07 elements/s | 2.81e+07 | 2.887e+07 |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 3.854e+08 elements/s | 3.777e+08 | 3.885e+08 |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 2.775e+08 elements/s | 2.783e+08 | 2.844e+08 |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 1.795e+08 elements/s | 1.788e+08 | 1.895e+08 |
| compute/kernels-sort-u32-throughput | 16,384 | 2.92e+07 keys/s | 2.899e+07 | 2.994e+07 |
| compute/kernels-sort-u32-throughput | 262,144 | 4.274e+08 keys/s | 4.276e+08 | 4.306e+08 |
| compute/kernels-sort-u32-throughput | 2,097,152 | 5.692e+08 keys/s | 5.602e+08 | 5.964e+08 |
| compute/kernels-sort-u32-throughput | 16,777,216 | 2.293e+08 keys/s | 2.291e+08 | 2.43e+08 |
| compute/kernels-sum-f32-throughput | 65,536 | 1.082e+09 elements/s | 9.006e+08 | 1.215e+09 |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.86e+10 elements/s | 1.851e+10 | 1.935e+10 |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.739e+10 elements/s | 4.733e+10 | 4.742e+10 |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.829e+10 elements/s | 4.829e+10 | 4.85e+10 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 1,048,576 | 9.378e+09 elements/s | 9.401e+09 | 9.517e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 8,388,608 | 4.945e+09 elements/s | 4.938e+09 | 4.98e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 16,777,216 | 4.608e+09 elements/s | 4.557e+09 | 4.636e+09 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.357e+10 elements/s | 1.397e+10 | 2.055e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.805e+10 elements/s | 3.8e+10 | 3.866e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.988e+10 elements/s | 3.984e+10 | 4.009e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 256 | 1.104e+10 elements/s | 1.106e+10 | 1.135e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 1,024 | 1.035e+10 elements/s | 1.034e+10 | 1.044e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 2,048 | 1.001e+10 elements/s | 9.969e+09 | 1.009e+10 |
| compute/ndarray-contiguous-cpu-f32-throughput | 256 | 3.296e+09 elements/s | 3.293e+09 | 3.346e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 1,024 | 2.671e+09 elements/s | 2.672e+09 | 2.706e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 2,048 | 1.823e+09 elements/s | 1.817e+09 | 1.844e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.308e+09 elements/s | 1.294e+09 | 1.376e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.735e+10 elements/s | 1.717e+10 | 1.821e+10 |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.474e+10 elements/s | 1.474e+10 | 1.484e+10 |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.647e+09 elements/s | 4.659e+09 | 4.89e+09 |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.681e+10 elements/s | 3.7e+10 | 3.859e+10 |
| compute/ndarray-max-gpu-u16-throughput | 256 | 9.028e+10 elements/s | 9.03e+10 | 9.105e+10 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 256 | 1.902e+08 elements/s | 1.902e+08 | 1.918e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 1,024 | 1.938e+08 elements/s | 1.936e+08 | 1.946e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 4,096 | 2.223e+08 elements/s | 2.223e+08 | 2.238e+08 |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.26e+09 elements/s | 1.224e+09 | 1.349e+09 |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.174e+10 elements/s | 1.171e+10 | 1.25e+10 |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.842e+10 elements/s | 2.835e+10 | 2.854e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.822e+08 elements/s | 9.717e+08 | 1.084e+09 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.456e+10 elements/s | 1.448e+10 | 1.464e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.8e+10 elements/s | 1.802e+10 | 1.821e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 3.303e+09 elements/s | 3.138e+09 | 3.548e+09 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.911e+10 elements/s | 1.889e+10 | 1.927e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.239e+10 elements/s | 2.241e+10 | 2.261e+10 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.639e+08 elements/s | 4.634e+08 | 4.645e+08 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 8.03e+09 elements/s | 8.014e+09 | 8.066e+09 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.126e+10 elements/s | 1.127e+10 | 1.14e+10 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 64 | 6.052e+07 elements/s | 6.052e+07 | 6.119e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 128 | 6.314e+07 elements/s | 6.283e+07 | 6.354e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 256 | 6.395e+07 elements/s | 6.379e+07 | 6.44e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 128 | 9.115e+07 elements/s | 8.988e+07 | 9.169e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 256 | 9.377e+07 elements/s | 9.298e+07 | 9.451e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 512 | 9.409e+07 elements/s | 9.337e+07 | 9.514e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 16 | 5.551e+07 elements/s | 5.527e+07 | 5.575e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 32 | 5.659e+07 elements/s | 5.616e+07 | 5.69e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 64 | 5.608e+07 elements/s | 5.618e+07 | 5.68e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 16 | 8.611e+07 elements/s | 8.554e+07 | 8.659e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 32 | 8.926e+07 elements/s | 8.883e+07 | 9.067e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 64 | 9.086e+07 elements/s | 9.043e+07 | 9.137e+07 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 2.152e+09 elements/s | 2.052e+09 | 2.202e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.805e+09 elements/s | 4.766e+09 | 4.977e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.049e+10 elements/s | 1.034e+10 | 1.058e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 3.439e+09 elements/s | 3.24e+09 | 4.131e+09 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.022e+10 elements/s | 1.012e+10 | 1.078e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.598e+10 elements/s | 1.594e+10 | 1.612e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.82e+09 elements/s | 3.504e+09 | 4.517e+09 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.13e+10 elements/s | 1.13e+10 | 1.139e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.149e+10 elements/s | 1.149e+10 | 1.162e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 3.098e+09 elements/s | 3.507e+09 | 5.012e+09 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.252e+10 elements/s | 1.253e+10 | 1.273e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.301e+10 elements/s | 1.303e+10 | 1.326e+10 |
| compute/ndarray-sum-cpu-f32-throughput | 256 | 1.216e+09 elements/s | 1.212e+09 | 1.232e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 1,024 | 1.19e+09 elements/s | 1.175e+09 | 1.195e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 4,096 | 1.618e+09 elements/s | 1.612e+09 | 1.624e+09 |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 8.743e+08 elements/s | 7.246e+08 | 1.005e+09 |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.161e+10 elements/s | 2.141e+10 | 2.281e+10 |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.66e+10 elements/s | 5.644e+10 | 5.685e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.67e+08 elements/s | 9.66e+08 | 9.794e+08 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.964e+10 elements/s | 1.891e+10 | 1.982e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.664e+10 elements/s | 5.66e+10 | 5.696e+10 |
| compute/ndarray-var-cpu-f32-throughput | 256 | 6.056e+08 elements/s | 6.051e+08 | 6.087e+08 |
| compute/ndarray-var-cpu-f32-throughput | 1,024 | 5.868e+08 elements/s | 5.867e+08 | 5.885e+08 |
| compute/ndarray-var-cpu-f32-throughput | 4,096 | 7.876e+08 elements/s | 7.87e+08 | 7.903e+08 |
| compute/ndarray-var-gpu-f32-throughput | 256 | 3.913e+08 elements/s | 3.791e+08 | 5.82e+08 |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.381e+10 elements/s | 1.367e+10 | 1.461e+10 |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.825e+10 elements/s | 2.821e+10 | 2.836e+10 |
| compute/readbackring-read-throughput | 262,144 | 1.483e+08 bytes/s | 1.532e+08 | 1.995e+08 |
| compute/readbackring-read-throughput | 1,048,576 | 3.114e+08 bytes/s | 3.154e+08 | 3.574e+08 |
| compute/readbackring-read-throughput | 8,388,608 | 1.938e+09 bytes/s | 1.923e+09 | 1.998e+09 |
| compute/storagebuffer-write-throughput | 65,536 | 3.385e+09 bytes/s | 3.334e+09 | 3.465e+09 |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.104e+09 bytes/s | 4.038e+09 | 4.248e+09 |
| compute/storagebuffer-write-throughput | 8,388,608 | 5.992e+09 bytes/s | 5.983e+09 | 6.178e+09 |
| gltf/accessors-read-interleaved-vec3-throughput | 262,144 | 1.346e+08 elements/s | 1.349e+08 | 1.398e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 1,048,576 | 1.262e+08 elements/s | 1.283e+08 | 1.366e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 4,194,304 | 1.215e+08 elements/s | 1.21e+08 | 1.296e+08 |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.161 ms | 2.198 | 2.591 |
| interact/renderer-pointcloud-pick-latency | 262,144 | 3.173 ms | 3.221 | 3.757 |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.618e+09 bytes/s | 8.579e+09 | 8.763e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.645e+09 bytes/s | 2.821e+09 | 3.242e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.771e+09 bytes/s | 4.379e+09 | 4.847e+09 |
| interop/python-from-cpundarray-throughput | 1,048,576 | 3.727e+10 bytes/s | 3.736e+10 | 3.794e+10 |
| interop/python-from-cpundarray-throughput | 4,194,304 | 3.248e+10 bytes/s | 3.25e+10 | 3.313e+10 |
| interop/python-from-cpundarray-throughput | 16,777,216 | 1.986e+10 bytes/s | 1.967e+10 | 2.003e+10 |
| interop/python-from-gpundarray-throughput | 16,777,216 | 5.084e+09 bytes/s | 5.114e+09 | 5.316e+09 |
| interop/python-from-gpundarray-throughput | 25,165,824 | 5.222e+09 bytes/s | 5.188e+09 | 5.399e+09 |
| interop/python-from-gpundarray-throughput | 33,554,432 | 5.166e+09 bytes/s | 5.202e+09 | 5.407e+09 |
| interop/python-to-cpundarray-fortran-throughput | 1,048,576 | 3.718e+10 bytes/s | 3.713e+10 | 3.787e+10 |
| interop/python-to-cpundarray-fortran-throughput | 4,194,304 | 3.165e+10 bytes/s | 3.171e+10 | 3.326e+10 |
| interop/python-to-cpundarray-fortran-throughput | 16,777,216 | 1.986e+10 bytes/s | 1.967e+10 | 2.006e+10 |
| interop/python-to-cpundarray-throughput | 1,048,576 | 3.727e+10 bytes/s | 3.708e+10 | 3.767e+10 |
| interop/python-to-cpundarray-throughput | 4,194,304 | 3.137e+10 bytes/s | 3.153e+10 | 3.256e+10 |
| interop/python-to-cpundarray-throughput | 16,777,216 | 1.985e+10 bytes/s | 1.976e+10 | 2.015e+10 |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.715e+08 bytes/s | 8.501e+08 | 9.026e+08 |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 1.033e+09 bytes/s | 1.062e+09 | 1.287e+09 |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.31e+09 bytes/s | 1.276e+09 | 1.34e+09 |
| interop/python-to-gpundarray-throughput | 1,048,576 | 3.796e+09 bytes/s | 3.86e+09 | 4.658e+09 |
| interop/python-to-gpundarray-throughput | 4,194,304 | 1.004e+10 bytes/s | 8.942e+09 | 1.078e+10 |
| interop/python-to-gpundarray-throughput | 16,777,216 | 9.765e+09 bytes/s | 9.35e+09 | 9.892e+09 |
| interop/webassembly-view-copy-throughput | 1,048,576 | 37.46 GB/s | 37.45 | 38.23 |
| interop/webassembly-view-copy-throughput | 4,194,304 | 31.27 GB/s | 31.27 | 32.34 |
| interop/webassembly-view-copy-throughput | 16,777,216 | 20.09 GB/s | 19.99 | 20.34 |
| math/mat4-mul-throughput | 10,000 | 2.379e+06 operations/s | 2.372e+06 | 2.415e+06 |
| math/mat4-mul-throughput | 100,000 | 2.395e+06 operations/s | 2.384e+06 | 2.412e+06 |
| math/mat4-mul-throughput | 500,000 | 2.375e+06 operations/s | 2.37e+06 | 2.402e+06 |
| math/mat4d-mul-throughput | 250,000 | 1.312e+08 operations/s | 1.06e+08 | 1.334e+08 |
| math/mat4d-mul-throughput | 1,000,000 | 1.284e+08 operations/s | 1.092e+08 | 1.34e+08 |
| math/mat4d-mul-throughput | 4,000,000 | 1.329e+08 operations/s | 1.156e+08 | 1.34e+08 |
| math/mat4f-mul-throughput | 250,000 | 1.861e+08 operations/s | 1.858e+08 | 1.867e+08 |
| math/mat4f-mul-throughput | 1,000,000 | 1.853e+08 operations/s | 1.85e+08 | 1.866e+08 |
| math/mat4f-mul-throughput | 4,000,000 | 1.851e+08 operations/s | 1.848e+08 | 1.866e+08 |
| math/transform-set-position-update-all-throughput | 8,192 | 3.961e+07 transforms/s | 3.91e+07 | 4.006e+07 |
| math/transform-set-position-update-all-throughput | 32,768 | 3.989e+07 transforms/s | 3.628e+07 | 4.061e+07 |
| math/transform-set-position-update-all-throughput | 65,536 | 3.555e+07 transforms/s | 3.552e+07 | 3.644e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.362e+07 instances/s | 6.345e+07 | 6.518e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.432e+07 instances/s | 6.439e+07 | 6.54e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.345e+07 instances/s | 9.322e+07 | 9.497e+07 |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.576e+08 cells/s | 3.361e+08 | 3.918e+08 |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.188e+08 cells/s | 4.848e+08 | 5.503e+08 |
| objects/latticespace-set-data-upload-throughput | 524,288 | 6.135e+08 cells/s | 5.605e+08 | 6.458e+08 |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.436e+07 nodes/s | 7.156e+07 | 7.858e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.459e+07 nodes/s | 8.444e+07 | 8.674e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.094e+08 nodes/s | 1.072e+08 | 1.139e+08 |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.479e+08 points/s | 2.451e+08 | 2.534e+08 |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.604e+08 points/s | 2.594e+08 | 2.635e+08 |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.847e+08 points/s | 3.852e+08 | 3.931e+08 |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 6.096e+07 splats/s | 5.979e+07 | 6.31e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.38e+07 splats/s | 6.195e+07 | 6.495e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.359e+07 splats/s | 9.352e+07 | 9.583e+07 |
| render/renderer-antialias-render-frame | 1,280 | 0.1018 ms/frame | 0.1042 | 0.1169 |
| render/renderer-antialias-render-frame | 2,400 | 0.3502 ms/frame | 0.3498 | 0.3516 |
| render/renderer-antialias-render-frame | 3,200 | 0.655 ms/frame | 0.655 | 0.6601 |
| render/renderer-data-material-render-frame | 262,144 | 0.11 ms/frame | 0.11 | 0.1118 |
| render/renderer-data-material-render-frame | 2,097,152 | 0.5736 ms/frame | 0.5737 | 0.5806 |
| render/renderer-data-material-render-frame | 8,388,608 | 2.311 ms/frame | 2.31 | 2.355 |
| render/renderer-directional-shadows-render-frame | 8 | 0.09827 ms/frame | 0.1031 | 0.1298 |
| render/renderer-directional-shadows-render-frame | 128 | 0.1077 ms/frame | 0.1063 | 0.1111 |
| render/renderer-directional-shadows-render-frame | 512 | 0.3099 ms/frame | 0.312 | 0.3209 |
| render/renderer-frustum-culling-render-frame | 128 | 0.0682 ms/frame | 0.06848 | 0.07274 |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.1556 ms/frame | 0.1554 | 0.1621 |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.5842 ms/frame | 0.5843 | 0.6501 |
| render/renderer-glyphfield-render-frame | 16,384 | 0.3519 ms/frame | 0.3817 | 0.4424 |
| render/renderer-glyphfield-render-frame | 131,072 | 2.939 ms/frame | 3.109 | 3.494 |
| render/renderer-glyphfield-render-frame | 524,288 | 11.62 ms/frame | 12.34 | 14.01 |
| render/renderer-latticespace-render-frame | 32,768 | 0.2511 ms/frame | 0.2525 | 0.2703 |
| render/renderer-latticespace-render-frame | 262,144 | 1.289 ms/frame | 1.293 | 1.322 |
| render/renderer-latticespace-render-frame | 1,000,000 | 4.537 ms/frame | 4.522 | 4.597 |
| render/renderer-many-meshes-render-frame | 64 | 0.067 ms/frame | 0.06894 | 0.0772 |
| render/renderer-many-meshes-render-frame | 1,024 | 0.1105 ms/frame | 0.1107 | 0.1172 |
| render/renderer-many-meshes-render-frame | 4,096 | 0.3734 ms/frame | 0.3696 | 0.3795 |
| render/renderer-many-pointclouds-render-frame | 16 | 0.08774 ms/frame | 0.0871 | 0.09281 |
| render/renderer-many-pointclouds-render-frame | 256 | 0.3896 ms/frame | 0.3945 | 0.4266 |
| render/renderer-many-pointclouds-render-frame | 1,024 | 1.339 ms/frame | 1.351 | 1.44 |
| render/renderer-mesh-render-frame | 262,144 | 0.1144 ms/frame | 0.1594 | 0.3351 |
| render/renderer-mesh-render-frame | 2,097,152 | 0.5701 ms/frame | 0.5706 | 0.5808 |
| render/renderer-mesh-render-frame | 8,388,608 | 2.306 ms/frame | 2.307 | 2.343 |
| render/renderer-mixed-materials-render-frame | 64 | 0.07922 ms/frame | 0.0828 | 0.09966 |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.1577 ms/frame | 0.1585 | 0.1694 |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.5609 ms/frame | 0.5598 | 0.5769 |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.503 ms/frame | 0.5027 | 0.5055 |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 1.891 ms/frame | 1.892 | 1.918 |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 8.733 ms/frame | 8.711 | 8.997 |
| render/renderer-nodelink-render-frame | 1,024 | 0.105 ms/frame | 0.1222 | 0.1707 |
| render/renderer-nodelink-render-frame | 16,384 | 1.346 ms/frame | 1.345 | 1.355 |
| render/renderer-nodelink-render-frame | 65,536 | 4.786 ms/frame | 4.805 | 4.914 |
| render/renderer-occlusion-culling-render-frame | 64 | 0.0703 ms/frame | 0.07027 | 0.07489 |
| render/renderer-occlusion-culling-render-frame | 512 | 0.2855 ms/frame | 0.2868 | 0.2988 |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.123 ms/frame | 1.125 | 1.17 |
| render/renderer-pointcloud-render-frame | 65,536 | 0.1046 ms/frame | 0.1049 | 0.1071 |
| render/renderer-pointcloud-render-frame | 262,144 | 0.3548 ms/frame | 0.3545 | 0.3572 |
| render/renderer-pointcloud-render-frame | 1,048,576 | 1.367 ms/frame | 1.366 | 1.374 |
| render/renderer-splatfield-render-frame | 65,536 | 0.2342 ms/frame | 0.2343 | 0.2391 |
| render/renderer-splatfield-render-frame | 262,144 | 0.9938 ms/frame | 0.9964 | 1.016 |
| render/renderer-splatfield-render-frame | 1,048,576 | 1.656 ms/frame | 1.658 | 1.684 |
| render/renderer-transmission-mesh-render-frame | 16 | 0.1021 ms/frame | 0.1023 | 0.1093 |
| render/renderer-transmission-mesh-render-frame | 256 | 0.2311 ms/frame | 0.2318 | 0.2513 |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.5741 ms/frame | 0.5807 | 0.6138 |
| render/renderer-transparent-mesh-render-frame | 64 | 0.09816 ms/frame | 0.09857 | 0.1047 |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.5388 ms/frame | 0.5384 | 0.5743 |
| render/renderer-transparent-mesh-render-frame | 4,096 | 2.055 ms/frame | 2.061 | 2.099 |
| scaling/scale-service-percentile-stats-latency | 65,536 | 6.842 ms | 6.774 | 8.037 |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 7.583 ms | 7.659 | 8.85 |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 13.7 ms | 13.63 | 14.61 |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 19.68 ms | 19.7 | 20.74 |

## Measurement quality

Cases are listed when the interquartile range exceeds 10% of the median, the spread of round medians exceeds 10%, the drift within a round exceeds 10%, or more than 10% of the samples are outliers.

- compute/cpundarray-upload-to-gpu-throughput (4,194,304): IQR 9.5%, round spread 12.7%, drift 0.5%, 5 outliers
- compute/cpundarray-upload-to-gpu-throughput (16,777,216): IQR 11.2%, round spread 11.5%, drift 0.2%, 6 outliers
- compute/cpundarray-upload-to-gpu-throughput (33,554,432): IQR 11.0%, round spread 12.0%, drift 0.3%, 6 outliers
- compute/gpundarray-readback-to-cpu-throughput (16,777,216): IQR 3.8%, round spread 3.7%, drift 3.0%, 2 outliers
- compute/kernels-argmax-f32-throughput (65,536): IQR 8.2%, round spread 25.3%, drift 6.7%, 2 outliers
- compute/kernels-argmax-f32-throughput (8,388,608): IQR 0.3%, round spread 0.2%, drift 0.2%, 2 outliers
- compute/kernels-argmin-f32-throughput (1,048,576): IQR 4.3%, round spread 3.9%, drift 10.7%, 1 outlier
- compute/kernels-argmin-f32-throughput (8,388,608): IQR 0.2%, round spread 0.1%, drift 7.0%, 3 outliers
- compute/kernels-axpy-f32-throughput (1,048,576): IQR 5.7%, round spread 4.4%, drift 21.8%, 2 outliers
- compute/kernels-compact-f32-throughput (16,777,216): IQR 2.0%, round spread 2.9%, drift 0.4%, 2 outliers
- compute/kernels-compact-u32-throughput (16,777,216): IQR 2.2%, round spread 2.5%, drift 1.0%, 2 outliers
- compute/kernels-dot-f32-throughput (65,536): IQR 5.3%, round spread 0.7%, drift 10.4%, 1 outlier
- compute/kernels-dot-f32-throughput (1,048,576): IQR 4.9%, round spread 3.1%, drift 2.2%, 3 outliers
- compute/kernels-histogram-u32-throughput (8,388,608): IQR 0.1%, round spread 0.1%, drift 1.0%, 3 outliers
- compute/kernels-lu-factor-c64-batch-throughput (128): IQR 0.9%, round spread 0.9%, drift 1.7%, 2 outliers
- compute/kernels-lu-factor-c64-n-throughput (64): IQR 0.4%, round spread 0.4%, drift 0.3%, 2 outliers
- compute/kernels-lu-factor-c64-n-throughput (256): IQR 1.1%, round spread 1.5%, drift 0.4%, 2 outliers
- compute/kernels-lu-factor-f32-batch-throughput (4): IQR 0.9%, round spread 0.8%, drift 1.8%, 2 outliers
- compute/kernels-lu-factor-f32-n-throughput (32): IQR 1.9%, round spread 2.0%, drift 2.5%, 2 outliers
- compute/kernels-lu-factor-f32-n-throughput (64): IQR 0.6%, round spread 0.8%, drift 1.3%, 2 outliers
- compute/kernels-lu-factor-f32-n-throughput (160): IQR 0.2%, round spread 0.0%, drift 0.1%, 3 outliers
- compute/kernels-lu-factor-f32-n-throughput (1,024): IQR 4.1%, round spread 1.7%, drift 11.3%, 2 outliers
- compute/kernels-lu-solve-c64-batch-throughput (1): IQR 0.3%, round spread 0.3%, drift 0.2%, 2 outliers
- compute/kernels-lu-solve-c64-batch-throughput (8): IQR 0.3%, round spread 0.1%, drift 1.0%, 2 outliers
- compute/kernels-lu-solve-c64-batch-throughput (64): IQR 0.3%, round spread 0.8%, drift 0.7%, 3 outliers
- compute/kernels-lu-solve-c64-n-throughput (128): IQR 0.4%, round spread 0.9%, drift 0.8%, 2 outliers
- compute/kernels-lu-solve-f32-batch-throughput (1): IQR 0.4%, round spread 0.6%, drift 0.8%, 4 outliers
- compute/kernels-lu-solve-f32-batch-throughput (2): IQR 0.2%, round spread 0.6%, drift 0.1%, 4 outliers
- compute/kernels-lu-solve-f32-batch-throughput (4): IQR 0.7%, round spread 0.8%, drift 0.1%, 7 outliers
- compute/kernels-lu-solve-f32-batch-throughput (8): IQR 0.3%, round spread 0.4%, drift 0.2%, 4 outliers
- compute/kernels-lu-solve-f32-batch-throughput (16): IQR 0.2%, round spread 0.2%, drift 0.0%, 2 outliers
- compute/kernels-lu-solve-f32-batch-throughput (128): IQR 0.3%, round spread 0.3%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (64): IQR 3.6%, round spread 1.2%, drift 4.4%, 4 outliers
- compute/kernels-matmul-c64-throughput (256): IQR 10.8%, round spread 5.9%, drift 8.5%, 0 outliers
- compute/kernels-matmul-encoded-f32-throughput (128): IQR 9.5%, round spread 10.4%, drift 4.0%, 0 outliers
- compute/kernels-matmul-f32-throughput (128): IQR 4.6%, round spread 4.9%, drift 7.2%, 3 outliers
- compute/kernels-matmul-u32-throughput (128): IQR 2.1%, round spread 0.7%, drift 16.5%, 2 outliers
- compute/kernels-min-f32-throughput (1,048,576): IQR 7.1%, round spread 14.7%, drift 4.9%, 2 outliers
- compute/kernels-scale-extract-f32-throughput (65,536): IQR 3.7%, round spread 2.1%, drift 13.6%, 3 outliers
- compute/kernels-scale-extract-f32-throughput (1,048,576): IQR 23.5%, round spread 32.5%, drift 3.2%, 0 outliers
- compute/kernels-scale-histogram-f32-throughput (65,536): IQR 4.9%, round spread 18.8%, drift 32.5%, 5 outliers
- compute/kernels-scale-histogram-f32-throughput (8,388,608): IQR 0.2%, round spread 0.4%, drift 1.0%, 5 outliers
- compute/kernels-scale-remap-f32-throughput (1,048,576): IQR 6.0%, round spread 8.8%, drift 15.1%, 2 outliers
- compute/kernels-scan-exclusive-u32-throughput (65,536): IQR 5.5%, round spread 5.8%, drift 2.9%, 2 outliers
- compute/kernels-scan-exclusive-u32-throughput (1,048,576): IQR 4.0%, round spread 5.2%, drift 2.5%, 2 outliers
- compute/kernels-sort-pairs-u32-throughput (16,384): IQR 1.6%, round spread 4.2%, drift 9.1%, 2 outliers
- compute/kernels-sort-pairs-u32-throughput (262,144): IQR 1.0%, round spread 0.6%, drift 1.3%, 3 outliers
- compute/kernels-sort-u32-throughput (16,384): IQR 1.8%, round spread 0.4%, drift 2.5%, 2 outliers
- compute/kernels-sum-f32-throughput (65,536): IQR 48.8%, round spread 27.4%, drift 111.5%, 5 outliers
- compute/kernels-sum-f32-throughput (8,388,608): IQR 0.3%, round spread 0.5%, drift 0.1%, 5 outliers
- compute/ndarray-cast-cpu-u8-f32-throughput (16,777,216): IQR 2.4%, round spread 1.1%, drift 3.5%, 5 outliers
- compute/ndarray-cast-gpu-u8-f32-throughput (1,048,576): IQR 51.2%, round spread 16.1%, drift 76.6%, 0 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (256): IQR 4.1%, round spread 5.4%, drift 1.5%, 3 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (1,024): IQR 11.4%, round spread 9.4%, drift 9.6%, 0 outliers
- compute/ndarray-normalize-gpu-f32-throughput (256): IQR 4.2%, round spread 0.3%, drift 14.8%, 3 outliers
- compute/ndarray-normalize-gpu-minmax-f32-throughput (256): IQR 8.5%, round spread 3.3%, drift 13.7%, 1 outlier
- compute/ndarray-normalize-gpu-minmax-f32-throughput (1,024): IQR 0.6%, round spread 0.6%, drift 0.2%, 2 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (64): IQR 12.7%, round spread 22.0%, drift 34.4%, 3 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (128): IQR 0.4%, round spread 2.6%, drift 7.1%, 4 outliers
- compute/ndarray-normalize-gpu-zscore-f32-throughput (256): IQR 0.4%, round spread 0.5%, drift 0.0%, 4 outliers
- compute/ndarray-resize-cpu-cubic-antialias-f32-throughput (256): IQR 0.8%, round spread 0.8%, drift 0.9%, 2 outliers
- compute/ndarray-resize-cpu-linear-f32-throughput (128): IQR 3.5%, round spread 3.6%, drift 2.2%, 5 outliers
- compute/ndarray-resize-cpu-tricubic-f32-throughput (16): IQR 1.4%, round spread 2.0%, drift 0.7%, 3 outliers
- compute/ndarray-resize-cpu-trilinear-f32-throughput (16): IQR 2.2%, round spread 2.4%, drift 0.4%, 2 outliers
- compute/ndarray-resize-gpu-cubic-antialias-f32-throughput (128): IQR 6.1%, round spread 4.3%, drift 5.6%, 2 outliers
- compute/ndarray-resize-gpu-cubic-antialias-f32-throughput (512): IQR 4.2%, round spread 0.3%, drift 0.9%, 5 outliers
- compute/ndarray-resize-gpu-linear-f32-throughput (256): IQR 10.2%, round spread 5.3%, drift 61.2%, 4 outliers
- compute/ndarray-resize-gpu-tricubic-f32-throughput (32): IQR 20.3%, round spread 16.3%, drift 19.0%, 3 outliers
- compute/ndarray-resize-gpu-trilinear-f32-throughput (32): IQR 67.6%, round spread 63.1%, drift 80.7%, 0 outliers
- compute/ndarray-sum-cpu-f32-throughput (1,024): IQR 0.9%, round spread 2.2%, drift 8.8%, 3 outliers
- compute/ndarray-sum-gpu-f32-throughput (256): IQR 45.0%, round spread 5.9%, drift 60.2%, 5 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (1,024): IQR 1.3%, round spread 1.1%, drift 21.9%, 3 outliers
- compute/ndarray-var-gpu-f32-throughput (256): IQR 80.1%, round spread 82.5%, drift 79.4%, 0 outliers
- compute/readbackring-read-throughput (262,144): IQR 20.4%, round spread 26.6%, drift 11.2%, 0 outliers
- compute/readbackring-read-throughput (1,048,576): IQR 11.0%, round spread 3.9%, drift 11.1%, 0 outliers
- compute/storagebuffer-write-throughput (1,048,576): IQR 7.3%, round spread 10.4%, drift 5.9%, 0 outliers
- gltf/accessors-read-interleaved-vec3-throughput (1,048,576): IQR 4.5%, round spread 4.7%, drift 1.6%, 2 outliers
- interact/renderer-pointcloud-pick-latency (65,536): IQR 21.4%, round spread 22.4%, drift 24.5%, 0 outliers
- interact/renderer-pointcloud-pick-latency (262,144): IQR 11.0%, round spread 14.2%, drift 8.9%, 0 outliers
- interop/python-copyinto-gpundarray-view-throughput (4,194,304): IQR 22.0%, round spread 23.2%, drift 1.6%, 6 outliers
- interop/python-copyinto-gpundarray-view-throughput (16,777,216): IQR 26.0%, round spread 27.6%, drift 0.7%, 6 outliers
- interop/python-to-cpundarray-fortran-throughput (1,048,576): IQR 0.6%, round spread 0.8%, drift 1.6%, 3 outliers
- interop/python-to-cpundarray-fortran-throughput (16,777,216): IQR 2.1%, round spread 1.9%, drift 1.8%, 2 outliers
- interop/python-to-cpundarray-throughput (1,048,576): IQR 1.1%, round spread 1.5%, drift 4.7%, 2 outliers
- interop/python-to-gpundarray-strided-throughput (1,048,576): IQR 3.7%, round spread 1.5%, drift 5.5%, 3 outliers
- interop/python-to-gpundarray-strided-throughput (4,194,304): IQR 14.9%, round spread 0.8%, drift 30.7%, 0 outliers
- interop/python-to-gpundarray-strided-throughput (16,777,216): IQR 3.0%, round spread 1.1%, drift 2.7%, 2 outliers
- interop/python-to-gpundarray-throughput (1,048,576): IQR 21.4%, round spread 28.9%, drift 8.5%, 0 outliers
- interop/python-to-gpundarray-throughput (4,194,304): IQR 43.5%, round spread 44.3%, drift 6.6%, 6 outliers
- interop/python-to-gpundarray-throughput (16,777,216): IQR 2.0%, round spread 1.9%, drift 40.5%, 2 outliers
- math/mat4d-mul-throughput (250,000): IQR 56.4%, round spread 57.8%, drift 9.2%, 7 outliers
- math/mat4d-mul-throughput (1,000,000): IQR 51.5%, round spread 51.4%, drift 8.1%, 6 outliers
- math/mat4d-mul-throughput (4,000,000): IQR 40.0%, round spread 40.0%, drift 2.3%, 6 outliers
- math/mat4f-mul-throughput (250,000): IQR 0.3%, round spread 0.3%, drift 1.4%, 2 outliers
- math/transform-set-position-update-all-throughput (8,192): IQR 2.4%, round spread 2.5%, drift 2.8%, 2 outliers
- math/transform-set-position-update-all-throughput (32,768): IQR 29.4%, round spread 29.8%, drift 0.9%, 6 outliers
- objects/glyphfield-set-cpu-data-upload-throughput (131,072): IQR 1.0%, round spread 0.5%, drift 0.7%, 2 outliers
- objects/latticespace-set-data-upload-throughput (16,384): IQR 19.5%, round spread 7.0%, drift 19.7%, 0 outliers
- objects/latticespace-set-data-upload-throughput (131,072): IQR 21.9%, round spread 3.6%, drift 18.2%, 2 outliers
- objects/latticespace-set-data-upload-throughput (524,288): IQR 23.7%, round spread 12.7%, drift 20.8%, 4 outliers
- objects/nodelink-update-node-positions-upload-throughput (16,384): IQR 11.4%, round spread 2.7%, drift 4.8%, 2 outliers
- objects/nodelink-update-node-positions-upload-throughput (524,288): IQR 4.5%, round spread 1.6%, drift 3.3%, 2 outliers
- objects/pointcloud-set-data-upload-throughput (131,072): IQR 1.3%, round spread 1.4%, drift 2.4%, 2 outliers
- objects/splatfield-refresh-wasm-upload-throughput (16,384): IQR 3.0%, round spread 2.3%, drift 14.1%, 2 outliers
- objects/splatfield-refresh-wasm-upload-throughput (131,072): IQR 1.3%, round spread 8.0%, drift 16.3%, 3 outliers
- render/renderer-antialias-render-frame (1,280): IQR 14.7%, round spread 8.4%, drift 19.2%, 0 outliers
- render/renderer-directional-shadows-render-frame (8): IQR 8.3%, round spread 7.4%, drift 21.3%, 3 outliers
- render/renderer-frustum-culling-render-frame (8,192): IQR 12.7%, round spread 16.9%, drift 3.9%, 0 outliers
- render/renderer-glyphfield-render-frame (16,384): IQR 25.6%, round spread 25.6%, drift 0.2%, 6 outliers
- render/renderer-glyphfield-render-frame (131,072): IQR 17.5%, round spread 19.1%, drift 1.2%, 6 outliers
- render/renderer-glyphfield-render-frame (524,288): IQR 20.2%, round spread 20.8%, drift 0.4%, 6 outliers
- render/renderer-latticespace-render-frame (32,768): IQR 1.5%, round spread 0.1%, drift 10.3%, 2 outliers
- render/renderer-many-meshes-render-frame (64): IQR 5.3%, round spread 2.3%, drift 8.4%, 2 outliers
- render/renderer-mesh-render-frame (262,144): IQR 49.3%, round spread 9.8%, drift 174.3%, 5 outliers
- render/renderer-mixed-materials-render-frame (64): IQR 7.8%, round spread 6.3%, drift 14.2%, 3 outliers
- render/renderer-nodelink-render-frame (1,024): IQR 38.1%, round spread 3.9%, drift 32.0%, 6 outliers
- render/renderer-transmission-mesh-render-frame (256): IQR 8.4%, round spread 7.7%, drift 11.4%, 0 outliers
- render/renderer-transparent-mesh-render-frame (64): IQR 6.0%, round spread 4.3%, drift 10.8%, 0 outliers
- scaling/scale-service-percentile-stats-latency (65,536): IQR 14.7%, round spread 20.9%, drift 6.7%, 0 outliers
- scaling/scale-service-percentile-stats-latency (1,048,576): IQR 10.9%, round spread 10.9%, drift 6.1%, 0 outliers

## GPU timing

| Benchmark | Size | Wall median | GPU median | GPU ÷ wall | GPU IQR |
|---|---:|---:|---:|---:|---:|
| compute/compute-dispatch-batch-throughput | 16 | 3.13e+05 dispatches/s | 3.28e+05 dispatches/s | 1.05 | 4.6% |
| compute/compute-dispatch-batch-throughput | 256 | 1.092e+06 dispatches/s | 1.102e+06 dispatches/s | 1.01 | 1.4% |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.114e+06 dispatches/s | 1.133e+06 dispatches/s | 1.02 | 1.4% |
| compute/kernels-add-f32-throughput | 65,536 | 17.89 GB/s | 18.37 GB/s | 1.03 | 3.2% |
| compute/kernels-add-f32-throughput | 1,048,576 | 280.8 GB/s | 289.2 GB/s | 1.03 | 3.9% |
| compute/kernels-add-f32-throughput | 8,388,608 | 243.8 GB/s | 247.4 GB/s | 1.01 | 0.2% |
| compute/kernels-add-f32-throughput | 16,777,216 | 245.5 GB/s | 250.3 GB/s | 1.02 | 0.3% |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.204e+09 elements/s | 1.239e+09 elements/s | 1.03 | 8.8% |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.907e+10 elements/s | 1.989e+10 elements/s | 1.04 | 4.5% |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.241e+10 elements/s | 5.303e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.353e+10 elements/s | 5.411e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.202e+09 elements/s | 1.252e+09 elements/s | 1.04 | 6.3% |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.9e+10 elements/s | 1.99e+10 elements/s | 1.05 | 3.3% |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.24e+10 elements/s | 5.297e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.358e+10 elements/s | 5.406e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-axpy-f32-throughput | 65,536 | 15.95 GB/s | 16.71 GB/s | 1.05 | 4.5% |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 244.7 GB/s | 256 GB/s | 1.05 | 5.9% |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 243.9 GB/s | 247.3 GB/s | 1.01 | 0.2% |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 245.4 GB/s | 249.9 GB/s | 1.02 | 0.7% |
| compute/kernels-compact-f32-throughput | 8,388,608 | 7.999e+09 elements/s | 8.243e+09 elements/s | 1.03 | 0.4% |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.146e+09 elements/s | 8.33e+09 elements/s | 1.02 | 0.3% |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.072e+09 elements/s | 7.186e+09 elements/s | 1.02 | 2.0% |
| compute/kernels-compact-u32-throughput | 8,388,608 | 7.999e+09 elements/s | 8.253e+09 elements/s | 1.03 | 0.4% |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.141e+09 elements/s | 8.329e+09 elements/s | 1.02 | 0.4% |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.077e+09 elements/s | 7.191e+09 elements/s | 1.02 | 2.1% |
| compute/kernels-dot-f32-throughput | 65,536 | 1.188e+09 elements/s | 1.242e+09 elements/s | 1.05 | 5.6% |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.921e+10 elements/s | 2.005e+10 elements/s | 1.04 | 4.5% |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.817e+10 elements/s | 2.856e+10 elements/s | 1.01 | 0.4% |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.894e+10 elements/s | 2.927e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.412e+09 elements/s | 1.449e+09 elements/s | 1.03 | 2.6% |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.262e+10 elements/s | 2.315e+10 elements/s | 1.02 | 2.5% |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.597e+10 elements/s | 5.679e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 5.965e+10 elements/s | 6.048e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.513 GFLOP/s | 5.586 GFLOP/s | 1.01 | 0.8% |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 11.01 GFLOP/s | 11.16 GFLOP/s | 1.01 | 0.9% |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.72 GFLOP/s | 22.05 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.25 GFLOP/s | 43.88 GFLOP/s | 1.01 | 0.8% |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.41 GFLOP/s | 87.61 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 141.4 GFLOP/s | 143.3 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 261.1 GFLOP/s | 264.7 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 381.3 GFLOP/s | 390.6 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 3.976 GFLOP/s | 4.086 GFLOP/s | 1.03 | 3.1% |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.61 GFLOP/s | 13.71 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.64 GFLOP/s | 21.99 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.6 GFLOP/s | 21.04 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.93 GFLOP/s | 71.89 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 134.5 GFLOP/s | 135.8 GFLOP/s | 1.01 | 0.8% |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 259.2 GFLOP/s | 265.3 GFLOP/s | 1.02 | 1.3% |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 364.2 GFLOP/s | 376.4 GFLOP/s | 1.03 | 3.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.698 GFLOP/s | 1.731 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.388 GFLOP/s | 3.451 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.783 GFLOP/s | 6.891 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.4 GFLOP/s | 13.72 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 26.91 GFLOP/s | 27.46 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.66 GFLOP/s | 45.5 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 73.21 GFLOP/s | 74.23 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.7 GFLOP/s | 124.3 GFLOP/s | 1.01 | 0.7% |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 1.024 GFLOP/s | 1.054 GFLOP/s | 1.03 | 2.0% |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.624 GFLOP/s | 3.652 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.75 GFLOP/s | 6.878 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.505 GFLOP/s | 7.622 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.81 GFLOP/s | 20.06 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.22 GFLOP/s | 37.62 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.75 GFLOP/s | 72.09 GFLOP/s | 1.02 | 1.5% |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 104.7 GFLOP/s | 108.6 GFLOP/s | 1.04 | 4.5% |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7881 GFLOP/s | 0.7931 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.568 GFLOP/s | 1.579 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.123 GFLOP/s | 3.143 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.242 GFLOP/s | 6.285 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.49 GFLOP/s | 12.58 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.55 GFLOP/s | 24.66 GFLOP/s | 1 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.43 GFLOP/s | 43.78 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.04 GFLOP/s | 69.71 GFLOP/s | 1.01 | 0.9% |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6626 GFLOP/s | 0.694 GFLOP/s | 1.05 | 1.8% |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.537 GFLOP/s | 1.558 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.129 GFLOP/s | 3.153 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.59 GFLOP/s | 5.652 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.642 GFLOP/s | 8.814 GFLOP/s | 1.02 | 0.6% |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3869 GFLOP/s | 0.3954 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2768 GFLOP/s | 0.2808 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2482 GFLOP/s | 0.2525 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4945 GFLOP/s | 0.5019 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.9838 GFLOP/s | 0.9993 GFLOP/s | 1.02 | 0.0% |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.966 GFLOP/s | 1.998 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.94 GFLOP/s | 3.999 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.808 GFLOP/s | 7.92 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.18 GFLOP/s | 15.38 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.43 GFLOP/s | 27.79 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.1673 GFLOP/s | 0.1731 GFLOP/s | 1.03 | 5.9% |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.4716 GFLOP/s | 0.4779 GFLOP/s | 1.01 | 3.4% |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9865 GFLOP/s | 1.002 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.816 GFLOP/s | 1.842 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.94 GFLOP/s | 2.986 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.1187 GFLOP/s | 0.1221 GFLOP/s | 1.03 | 0.5% |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1198 GFLOP/s | 0.1229 GFLOP/s | 1.03 | 0.8% |
| compute/kernels-matmul-c64-throughput | 128 | 340.4 GFLOP/s | 352.2 GFLOP/s | 1.03 | 2.1% |
| compute/kernels-matmul-c64-throughput | 256 | 2123 GFLOP/s | 2175 GFLOP/s | 1.02 | 10.8% |
| compute/kernels-matmul-c64-throughput | 512 | 2950 GFLOP/s | 2977 GFLOP/s | 1.01 | 1.6% |
| compute/kernels-matmul-c64-throughput | 1,024 | 3039 GFLOP/s | 3087 GFLOP/s | 1.02 | 2.5% |
| compute/kernels-matmul-c64-throughput | 2,048 | 2951 GFLOP/s | 3030 GFLOP/s | 1.03 | 3.3% |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 439.1 GFLOP/s | 452.5 GFLOP/s | 1.03 | 10.9% |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1058 GFLOP/s | 1074 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1178 GFLOP/s | 1209 GFLOP/s | 1.03 | 1.2% |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1204 GFLOP/s | 1231 GFLOP/s | 1.02 | 3.3% |
| compute/kernels-matmul-f32-throughput | 128 | 83.59 GFLOP/s | 87.53 GFLOP/s | 1.05 | 4.7% |
| compute/kernels-matmul-f32-throughput | 256 | 679.4 GFLOP/s | 711.9 GFLOP/s | 1.05 | 2.0% |
| compute/kernels-matmul-f32-throughput | 512 | 1163 GFLOP/s | 1176 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-matmul-f32-throughput | 1,024 | 1230 GFLOP/s | 1262 GFLOP/s | 1.03 | 1.7% |
| compute/kernels-matmul-f32-throughput | 2,048 | 1225 GFLOP/s | 1266 GFLOP/s | 1.03 | 1.6% |
| compute/kernels-matmul-f32-throughput | 4,096 | 1173 GFLOP/s | 1196 GFLOP/s | 1.02 | 1.6% |
| compute/kernels-matmul-u32-throughput | 128 | 84.26 Gops/s | 88.21 Gops/s | 1.05 | 2.3% |
| compute/kernels-matmul-u32-throughput | 256 | 696.5 Gops/s | 722.6 Gops/s | 1.04 | 2.8% |
| compute/kernels-matmul-u32-throughput | 512 | 1172 Gops/s | 1190 Gops/s | 1.02 | 0.1% |
| compute/kernels-matmul-u32-throughput | 1,024 | 1257 Gops/s | 1286 Gops/s | 1.02 | 0.6% |
| compute/kernels-matmul-u32-throughput | 2,048 | 1248 Gops/s | 1293 Gops/s | 1.04 | 0.8% |
| compute/kernels-matmul-u32-throughput | 4,096 | 1196 Gops/s | 1219 Gops/s | 1.02 | 1.7% |
| compute/kernels-min-f32-throughput | 65,536 | 1.222e+09 elements/s | 1.277e+09 elements/s | 1.04 | 6.4% |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.909e+10 elements/s | 1.995e+10 elements/s | 1.04 | 7.1% |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.237e+10 elements/s | 5.287e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.355e+10 elements/s | 5.413e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.327e+09 elements/s | 1.392e+09 elements/s | 1.05 | 4.1% |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 1.986e+10 elements/s | 2.091e+10 elements/s | 1.05 | 24.6% |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.023e+10 elements/s | 1.04e+10 elements/s | 1.02 | 0.8% |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.34e+09 elements/s | 1.382e+09 elements/s | 1.03 | 4.8% |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.068e+10 elements/s | 2.152e+10 elements/s | 1.04 | 3.8% |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.517e+10 elements/s | 5.592e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.923e+10 elements/s | 5.975e+10 elements/s | 1.01 | 0.3% |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.355e+09 elements/s | 1.419e+09 elements/s | 1.05 | 3.5% |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.135e+10 elements/s | 2.212e+10 elements/s | 1.04 | 6.4% |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.974e+10 elements/s | 3e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.039e+10 elements/s | 3.063e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.17e+09 elements/s | 1.22e+09 elements/s | 1.04 | 5.8% |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.881e+10 elements/s | 1.964e+10 elements/s | 1.04 | 4.0% |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.511e+10 elements/s | 1.531e+10 elements/s | 1.01 | 0.3% |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.529e+10 elements/s | 1.553e+10 elements/s | 1.02 | 0.1% |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 2.832e+07 elements/s | 2.932e+07 elements/s | 1.04 | 1.4% |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 3.854e+08 elements/s | 3.905e+08 elements/s | 1.01 | 0.4% |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 2.775e+08 elements/s | 2.873e+08 elements/s | 1.04 | 2.5% |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 1.795e+08 elements/s | 1.865e+08 elements/s | 1.04 | 4.9% |
| compute/kernels-sort-u32-throughput | 16,384 | 2.92e+07 keys/s | 3.015e+07 keys/s | 1.03 | 1.9% |
| compute/kernels-sort-u32-throughput | 262,144 | 4.274e+08 keys/s | 4.314e+08 keys/s | 1.01 | 0.2% |
| compute/kernels-sort-u32-throughput | 2,097,152 | 5.692e+08 keys/s | 5.82e+08 keys/s | 1.02 | 5.6% |
| compute/kernels-sort-u32-throughput | 16,777,216 | 2.293e+08 keys/s | 2.388e+08 keys/s | 1.04 | 4.9% |
| compute/kernels-sum-f32-throughput | 65,536 | 1.082e+09 elements/s | 1.267e+09 elements/s | 1.17 | 50.1% |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.86e+10 elements/s | 1.94e+10 elements/s | 1.04 | 4.2% |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.739e+10 elements/s | 4.753e+10 elements/s | 1 | 0.1% |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.829e+10 elements/s | 4.874e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.357e+10 elements/s | 1.383e+10 elements/s | 1.02 | 55.8% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.805e+10 elements/s | 3.883e+10 elements/s | 1.02 | 1.1% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.988e+10 elements/s | 4.026e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.308e+09 elements/s | 1.378e+09 elements/s | 1.05 | 3.6% |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.735e+10 elements/s | 1.772e+10 elements/s | 1.02 | 10.3% |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.474e+10 elements/s | 1.489e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.647e+09 elements/s | 4.857e+09 elements/s | 1.05 | 3.1% |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.681e+10 elements/s | 3.86e+10 elements/s | 1.05 | 3.3% |
| compute/ndarray-max-gpu-u16-throughput | 256 | 9.028e+10 elements/s | 9.136e+10 elements/s | 1.01 | 0.9% |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.26e+09 elements/s | 1.336e+09 elements/s | 1.06 | 4.6% |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.174e+10 elements/s | 1.23e+10 elements/s | 1.05 | 4.8% |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.842e+10 elements/s | 2.865e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.822e+08 elements/s | 1.015e+09 elements/s | 1.03 | 7.2% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.456e+10 elements/s | 1.472e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.8e+10 elements/s | 1.835e+10 elements/s | 1.02 | 0.5% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 3.303e+09 elements/s | 3.534e+09 elements/s | 1.07 | 13.8% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.911e+10 elements/s | 1.935e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.239e+10 elements/s | 2.263e+10 elements/s | 1.01 | 0.4% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.639e+08 elements/s | 4.7e+08 elements/s | 1.01 | 0.4% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 8.03e+09 elements/s | 8.119e+09 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.126e+10 elements/s | 1.141e+10 elements/s | 1.01 | 0.4% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 2.152e+09 elements/s | 2.215e+09 elements/s | 1.03 | 5.6% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.805e+09 elements/s | 5.029e+09 elements/s | 1.05 | 5.1% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.049e+10 elements/s | 1.108e+10 elements/s | 1.06 | 5.2% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 3.439e+09 elements/s | 3.541e+09 elements/s | 1.03 | 17.8% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.022e+10 elements/s | 1.053e+10 elements/s | 1.03 | 7.1% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.598e+10 elements/s | 1.619e+10 elements/s | 1.01 | 0.4% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.82e+09 elements/s | 4.093e+09 elements/s | 1.07 | 25.2% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.13e+10 elements/s | 1.143e+10 elements/s | 1.01 | 0.7% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.149e+10 elements/s | 1.167e+10 elements/s | 1.02 | 0.7% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 3.098e+09 elements/s | 3.113e+09 elements/s | 1 | 80.1% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.252e+10 elements/s | 1.263e+10 elements/s | 1.01 | 1.0% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.301e+10 elements/s | 1.318e+10 elements/s | 1.01 | 1.5% |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 8.743e+08 elements/s | 9.997e+08 elements/s | 1.14 | 50.8% |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.161e+10 elements/s | 2.226e+10 elements/s | 1.03 | 3.1% |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.66e+10 elements/s | 5.742e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.67e+08 elements/s | 9.856e+08 elements/s | 1.02 | 0.6% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.964e+10 elements/s | 2.014e+10 elements/s | 1.03 | 1.4% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.664e+10 elements/s | 5.742e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-var-gpu-f32-throughput | 256 | 3.913e+08 elements/s | 4.185e+08 elements/s | 1.07 | 85.0% |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.381e+10 elements/s | 1.399e+10 elements/s | 1.01 | 6.9% |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.825e+10 elements/s | 2.856e+10 elements/s | 1.01 | 0.3% |
| compute/storagebuffer-write-throughput | 65,536 | 3.385e+09 bytes/s | 3.438e+09 bytes/s | 1.02 | 4.2% |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.104e+09 bytes/s | 4.187e+09 bytes/s | 1.02 | 7.1% |
| compute/storagebuffer-write-throughput | 8,388,608 | 5.992e+09 bytes/s | 6.101e+09 bytes/s | 1.02 | 3.3% |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.618e+09 bytes/s | 8.93e+09 bytes/s | 1.04 | 3.8% |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.645e+09 bytes/s | 2.76e+09 bytes/s | 1.04 | 19.7% |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.771e+09 bytes/s | 4.816e+09 bytes/s | 1.01 | 26.2% |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.715e+08 bytes/s | 1.358e+09 bytes/s | 1.56 | 2.8% |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 1.033e+09 bytes/s | 1.133e+09 bytes/s | 1.1 | 13.4% |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.31e+09 bytes/s | 1.333e+09 bytes/s | 1.02 | 3.5% |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.362e+07 instances/s | 6.493e+07 instances/s | 1.02 | 3.9% |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.432e+07 instances/s | 6.569e+07 instances/s | 1.02 | 1.2% |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.345e+07 instances/s | 9.401e+07 instances/s | 1.01 | 2.3% |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.576e+08 cells/s | 3.735e+08 cells/s | 1.04 | 3.4% |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.188e+08 cells/s | 5.389e+08 cells/s | 1.04 | 3.9% |
| objects/latticespace-set-data-upload-throughput | 524,288 | 6.135e+08 cells/s | 6.364e+08 cells/s | 1.04 | 6.4% |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.436e+07 nodes/s | 7.786e+07 nodes/s | 1.05 | 8.2% |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.459e+07 nodes/s | 8.683e+07 nodes/s | 1.03 | 2.3% |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.094e+08 nodes/s | 1.118e+08 nodes/s | 1.02 | 4.3% |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.479e+08 points/s | 2.522e+08 points/s | 1.02 | 5.8% |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.604e+08 points/s | 2.658e+08 points/s | 1.02 | 1.3% |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.847e+08 points/s | 3.947e+08 points/s | 1.03 | 1.5% |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 6.096e+07 splats/s | 6.198e+07 splats/s | 1.02 | 2.9% |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.38e+07 splats/s | 6.507e+07 splats/s | 1.02 | 1.7% |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.359e+07 splats/s | 9.394e+07 splats/s | 1 | 1.9% |

## Operation detail

| Benchmark | Size | Operation median | Operation p95 | Submit median | Submit p95 |
|---|---:|---:|---:|---:|---:|
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.69 ms | 3.415 ms | 0.11 ms | 0.155 ms |
| interact/renderer-pointcloud-pick-latency | 262,144 | 2.99 ms | 4.288 ms | 0.14 ms | 0.23 ms |
| render/renderer-antialias-render-frame | 1,280 | 0.015 ms | 0.025 ms | 0.015 ms | 0.02 ms |
| render/renderer-antialias-render-frame | 2,400 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-antialias-render-frame | 3,200 | 0.025 ms | 0.05 ms | 0.025 ms | 0.05 ms |
| render/renderer-data-material-render-frame | 262,144 | 0.01 ms | 0.02 ms | 0.01 ms | 0.015 ms |
| render/renderer-data-material-render-frame | 2,097,152 | 0.02 ms | 0.055 ms | 0.02 ms | 0.055 ms |
| render/renderer-data-material-render-frame | 8,388,608 | 0.045 ms | 0.2363 ms | 0.04 ms | 0.23 ms |
| render/renderer-directional-shadows-render-frame | 8 | 0.025 ms | 0.045 ms | 0.025 ms | 0.045 ms |
| render/renderer-directional-shadows-render-frame | 128 | 0.1 ms | 0.115 ms | 0.1 ms | 0.115 ms |
| render/renderer-directional-shadows-render-frame | 512 | 0.3 ms | 0.345 ms | 0.295 ms | 0.345 ms |
| render/renderer-frustum-culling-render-frame | 128 | 0.02 ms | 0.035 ms | 0.02 ms | 0.03 ms |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.145 ms | 0.17 ms | 0.14 ms | 0.17 ms |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.525 ms | 0.625 ms | 0.525 ms | 0.625 ms |
| render/renderer-glyphfield-render-frame | 16,384 | 0.015 ms | 0.03 ms | 0.015 ms | 0.03 ms |
| render/renderer-glyphfield-render-frame | 131,072 | 0.06 ms | 0.2903 ms | 0.055 ms | 0.285 ms |
| render/renderer-glyphfield-render-frame | 524,288 | 0.11 ms | 0.5955 ms | 0.1075 ms | 0.57 ms |
| render/renderer-latticespace-render-frame | 32,768 | 0.015 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-latticespace-render-frame | 262,144 | 0.04 ms | 0.135 ms | 0.04 ms | 0.1295 ms |
| render/renderer-latticespace-render-frame | 1,000,000 | 0.09 ms | 0.4465 ms | 0.09 ms | 0.43 ms |
| render/renderer-many-meshes-render-frame | 64 | 0.02 ms | 0.025 ms | 0.02 ms | 0.025 ms |
| render/renderer-many-meshes-render-frame | 1,024 | 0.1 ms | 0.12 ms | 0.1 ms | 0.12 ms |
| render/renderer-many-meshes-render-frame | 4,096 | 0.36 ms | 0.4 ms | 0.355 ms | 0.4 ms |
| render/renderer-many-pointclouds-render-frame | 16 | 0.02 ms | 0.025 ms | 0.02 ms | 0.025 ms |
| render/renderer-many-pointclouds-render-frame | 256 | 0.13 ms | 0.17 ms | 0.13 ms | 0.17 ms |
| render/renderer-many-pointclouds-render-frame | 1,024 | 0.49 ms | 0.585 ms | 0.49 ms | 0.585 ms |
| render/renderer-mesh-render-frame | 262,144 | 0.015 ms | 0.035 ms | 0.015 ms | 0.035 ms |
| render/renderer-mesh-render-frame | 2,097,152 | 0.015 ms | 0.045 ms | 0.015 ms | 0.045 ms |
| render/renderer-mesh-render-frame | 8,388,608 | 0.05 ms | 0.2363 ms | 0.05 ms | 0.2225 ms |
| render/renderer-mixed-materials-render-frame | 64 | 0.025 ms | 0.04 ms | 0.025 ms | 0.04 ms |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.145 ms | 0.18 ms | 0.145 ms | 0.175 ms |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.54 ms | 0.6243 ms | 0.54 ms | 0.62 ms |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.04 ms | 0.07 ms | 0.04 ms | 0.07 ms |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 0.1675 ms | 0.5162 ms | 0.165 ms | 0.5075 ms |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 0.63 ms | 1.885 ms | 0.6275 ms | 1.867 ms |
| render/renderer-nodelink-render-frame | 1,024 | 0.015 ms | 0.025 ms | 0.015 ms | 0.02 ms |
| render/renderer-nodelink-render-frame | 16,384 | 0.04 ms | 0.14 ms | 0.035 ms | 0.135 ms |
| render/renderer-nodelink-render-frame | 65,536 | 0.07 ms | 0.4098 ms | 0.07 ms | 0.3965 ms |
| render/renderer-occlusion-culling-render-frame | 64 | 0.05 ms | 0.07 ms | 0.05 ms | 0.07 ms |
| render/renderer-occlusion-culling-render-frame | 512 | 0.27 ms | 0.325 ms | 0.27 ms | 0.32 ms |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.09 ms | 1.255 ms | 1.085 ms | 1.25 ms |
| render/renderer-pointcloud-render-frame | 65,536 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-pointcloud-render-frame | 262,144 | 0.01 ms | 0.025 ms | 0.01 ms | 0.025 ms |
| render/renderer-pointcloud-render-frame | 1,048,576 | 0.0375 ms | 0.115 ms | 0.035 ms | 0.105 ms |
| render/renderer-splatfield-render-frame | 65,536 | 0.01 ms | 0.025 ms | 0.01 ms | 0.025 ms |
| render/renderer-splatfield-render-frame | 262,144 | 0.025 ms | 0.1 ms | 0.025 ms | 0.095 ms |
| render/renderer-splatfield-render-frame | 1,048,576 | 0.035 ms | 0.09625 ms | 0.03 ms | 0.095 ms |
| render/renderer-transmission-mesh-render-frame | 16 | 0.025 ms | 0.03 ms | 0.025 ms | 0.03 ms |
| render/renderer-transmission-mesh-render-frame | 256 | 0.145 ms | 0.175 ms | 0.145 ms | 0.175 ms |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.51 ms | 0.61 ms | 0.51 ms | 0.605 ms |
| render/renderer-transparent-mesh-render-frame | 64 | 0.04 ms | 0.05 ms | 0.04 ms | 0.05 ms |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.475 ms | 0.61 ms | 0.475 ms | 0.61 ms |
| render/renderer-transparent-mesh-render-frame | 4,096 | 1.885 ms | 2.101 ms | 1.883 ms | 2.098 ms |
| scaling/scale-service-percentile-stats-latency | 65,536 | 6.537 ms | 10.16 ms | 5.862 ms | 8.26 ms |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 7.478 ms | 11.12 ms | 6.45 ms | 9.168 ms |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 13.33 ms | 16.25 ms | 10.74 ms | 13.74 ms |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 19.85 ms | 21.58 ms | 17.12 ms | 18.87 ms |
