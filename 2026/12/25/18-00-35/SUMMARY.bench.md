# WasmGPU benchmark report

## Environment

- Timestamp: 2026-12-25T23:00:35.313Z
- Commit: [`c9a1796`](https://github.com/Zushah/WasmGPU/commit/c9a1796b2d6712edc1760d696faf3a4a4f3a2150)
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
- GPU completion probe: median 0.18 ms, p95 2.74 ms, 18% over 1 ms
- Duration: 21.1 min

## Results

| Benchmark | Size | Median | Mean | p95 |
|---|---:|---:|---:|---:|
| compute/compute-create-pipeline-latency | 1 | 0.8125 ms | 0.8247 | 0.921 |
| compute/compute-create-pipeline-latency | 8 | 4.43 ms | 4.779 | 6.159 |
| compute/compute-create-pipeline-latency | 32 | 22.35 ms | 23.13 | 27.99 |
| compute/compute-dispatch-batch-throughput | 16 | 2.987e+05 dispatches/s | 2.908e+05 | 3.199e+05 |
| compute/compute-dispatch-batch-throughput | 256 | 1.092e+06 dispatches/s | 1.084e+06 | 1.104e+06 |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.117e+06 dispatches/s | 1.115e+06 | 1.127e+06 |
| compute/cpundarray-index-get-set-throughput | 65,536 | 3.258e+07 operations/s | 3.256e+07 | 3.277e+07 |
| compute/cpundarray-index-get-set-throughput | 262,144 | 3.22e+07 operations/s | 3.207e+07 | 3.238e+07 |
| compute/cpundarray-index-get-set-throughput | 1,048,576 | 3.199e+07 operations/s | 3.191e+07 | 3.22e+07 |
| compute/cpundarray-upload-to-gpu-throughput | 4,194,304 | 2.574e+09 bytes/s | 2.566e+09 | 2.624e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 16,777,216 | 2.578e+09 bytes/s | 2.581e+09 | 2.624e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 33,554,432 | 2.635e+09 bytes/s | 2.754e+09 | 3.032e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 16,777,216 | 5.13e+09 bytes/s | 5.092e+09 | 5.199e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 25,165,824 | 5.142e+09 bytes/s | 5.175e+09 | 5.303e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 33,554,432 | 5.241e+09 bytes/s | 5.227e+09 | 5.382e+09 |
| compute/kernels-add-f32-throughput | 65,536 | 17.48 GB/s | 17.24 | 18.12 |
| compute/kernels-add-f32-throughput | 1,048,576 | 280.8 GB/s | 280.4 | 293.5 |
| compute/kernels-add-f32-throughput | 8,388,608 | 242.9 GB/s | 242.6 | 243.7 |
| compute/kernels-add-f32-throughput | 16,777,216 | 245.4 GB/s | 244.5 | 246.9 |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.218e+09 elements/s | 1.199e+09 | 1.268e+09 |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.901e+10 elements/s | 1.877e+10 | 2.028e+10 |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.234e+10 elements/s | 5.245e+10 | 5.287e+10 |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.357e+10 elements/s | 5.35e+10 | 5.37e+10 |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.218e+09 elements/s | 1.2e+09 | 1.267e+09 |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.89e+10 elements/s | 1.894e+10 | 2.008e+10 |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.242e+10 elements/s | 5.144e+10 | 5.252e+10 |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.347e+10 elements/s | 5.348e+10 | 5.369e+10 |
| compute/kernels-axpy-f32-throughput | 65,536 | 16.3 GB/s | 16.02 | 16.88 |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 249.2 GB/s | 246.7 | 266.8 |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 242.4 GB/s | 242.6 | 244.7 |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 244.4 GB/s | 244.5 | 247.6 |
| compute/kernels-compact-f32-throughput | 8,388,608 | 7.987e+09 elements/s | 7.99e+09 | 8.104e+09 |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.145e+09 elements/s | 8.118e+09 | 8.229e+09 |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.208e+09 elements/s | 7.158e+09 | 7.301e+09 |
| compute/kernels-compact-u32-throughput | 8,388,608 | 7.978e+09 elements/s | 7.979e+09 | 8.118e+09 |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.1e+09 elements/s | 8.092e+09 | 8.187e+09 |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.136e+09 elements/s | 7.155e+09 | 7.287e+09 |
| compute/kernels-dot-f32-throughput | 65,536 | 1.203e+09 elements/s | 1.196e+09 | 1.254e+09 |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.941e+10 elements/s | 1.908e+10 | 1.999e+10 |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.817e+10 elements/s | 2.818e+10 | 2.832e+10 |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.888e+10 elements/s | 2.892e+10 | 2.916e+10 |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.411e+09 elements/s | 1.377e+09 | 1.442e+09 |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.161e+10 elements/s | 2.151e+10 | 2.294e+10 |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.59e+10 elements/s | 5.587e+10 | 5.609e+10 |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 5.965e+10 elements/s | 5.972e+10 | 6.021e+10 |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.496 GFLOP/s | 5.506 | 5.548 |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 10.93 GFLOP/s | 10.93 | 10.99 |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.68 GFLOP/s | 21.66 | 21.79 |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.31 GFLOP/s | 43.25 | 43.56 |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.24 GFLOP/s | 86.26 | 86.88 |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 141 GFLOP/s | 141.2 | 142.5 |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 261.3 GFLOP/s | 261.3 | 263.2 |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 383.1 GFLOP/s | 382.6 | 387.4 |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 4.077 GFLOP/s | 4.027 | 4.183 |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.58 GFLOP/s | 13.57 | 13.62 |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.68 GFLOP/s | 21.64 | 21.76 |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.66 GFLOP/s | 20.69 | 20.97 |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.57 GFLOP/s | 70.6 | 70.85 |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 133.8 GFLOP/s | 133.7 | 134.9 |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 259.9 GFLOP/s | 261.3 | 270.6 |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 372.3 GFLOP/s | 379.9 | 402.9 |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.702 GFLOP/s | 1.702 | 1.713 |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.384 GFLOP/s | 3.383 | 3.415 |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.758 GFLOP/s | 6.757 | 6.802 |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.44 GFLOP/s | 13.46 | 13.61 |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 27 GFLOP/s | 27.01 | 27.15 |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.68 GFLOP/s | 44.55 | 44.99 |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 73.15 GFLOP/s | 73.1 | 74.03 |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.1 GFLOP/s | 122.1 | 123 |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 1.009 GFLOP/s | 1.009 | 1.073 |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.619 GFLOP/s | 3.616 | 3.642 |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.732 GFLOP/s | 6.725 | 6.776 |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.524 GFLOP/s | 7.512 | 7.551 |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.81 GFLOP/s | 19.81 | 19.87 |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.37 GFLOP/s | 37.35 | 37.57 |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.56 GFLOP/s | 70.63 | 72.03 |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 103.1 GFLOP/s | 102.9 | 105.2 |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7865 GFLOP/s | 0.7839 | 0.7895 |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.568 GFLOP/s | 1.567 | 1.573 |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.122 GFLOP/s | 3.122 | 3.134 |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.244 GFLOP/s | 6.242 | 6.264 |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.49 GFLOP/s | 12.49 | 12.53 |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.54 GFLOP/s | 24.55 | 24.64 |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.44 GFLOP/s | 43.43 | 43.61 |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.06 GFLOP/s | 69.04 | 69.44 |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6476 GFLOP/s | 0.6438 | 0.6676 |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.533 GFLOP/s | 1.536 | 1.55 |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.119 GFLOP/s | 3.117 | 3.132 |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.591 GFLOP/s | 5.585 | 5.616 |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.627 GFLOP/s | 8.66 | 8.832 |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3833 GFLOP/s | 0.3841 | 0.388 |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2747 GFLOP/s | 0.2744 | 0.2766 |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2482 GFLOP/s | 0.2484 | 0.25 |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4943 GFLOP/s | 0.4944 | 0.4958 |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.9837 GFLOP/s | 0.9859 | 0.993 |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.966 GFLOP/s | 1.965 | 1.969 |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.941 GFLOP/s | 3.94 | 3.961 |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.816 GFLOP/s | 7.825 | 7.888 |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.21 GFLOP/s | 15.23 | 15.31 |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.4 GFLOP/s | 27.41 | 27.51 |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.1682 GFLOP/s | 0.1632 | 0.1769 |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.473 GFLOP/s | 0.4689 | 0.4744 |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9836 GFLOP/s | 0.9836 | 0.9851 |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.814 GFLOP/s | 1.816 | 1.829 |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.938 GFLOP/s | 2.938 | 2.961 |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.1184 GFLOP/s | 0.1182 | 0.1196 |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1188 GFLOP/s | 0.1189 | 0.1195 |
| compute/kernels-matmul-c64-throughput | 128 | 338.2 GFLOP/s | 337.9 | 357.6 |
| compute/kernels-matmul-c64-throughput | 256 | 2270 GFLOP/s | 2244 | 2290 |
| compute/kernels-matmul-c64-throughput | 512 | 2948 GFLOP/s | 2950 | 2991 |
| compute/kernels-matmul-c64-throughput | 1,024 | 3010 GFLOP/s | 3016 | 3149 |
| compute/kernels-matmul-c64-throughput | 2,048 | 2984 GFLOP/s | 2970 | 3028 |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 455.4 GFLOP/s | 445.5 | 465.8 |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1061 GFLOP/s | 1059 | 1067 |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1181 GFLOP/s | 1177 | 1199 |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1196 GFLOP/s | 1194 | 1235 |
| compute/kernels-matmul-f32-throughput | 128 | 83.49 GFLOP/s | 81.12 | 85.57 |
| compute/kernels-matmul-f32-throughput | 256 | 675.7 GFLOP/s | 672.4 | 708.1 |
| compute/kernels-matmul-f32-throughput | 512 | 1157 GFLOP/s | 1156 | 1160 |
| compute/kernels-matmul-f32-throughput | 1,024 | 1232 GFLOP/s | 1226 | 1246 |
| compute/kernels-matmul-f32-throughput | 2,048 | 1215 GFLOP/s | 1209 | 1246 |
| compute/kernels-matmul-f32-throughput | 4,096 | 1172 GFLOP/s | 1170 | 1184 |
| compute/kernels-matmul-u32-throughput | 128 | 83.55 Gops/s | 82.22 | 86.69 |
| compute/kernels-matmul-u32-throughput | 256 | 684.8 Gops/s | 660 | 700 |
| compute/kernels-matmul-u32-throughput | 512 | 1173 Gops/s | 1173 | 1175 |
| compute/kernels-matmul-u32-throughput | 1,024 | 1254 Gops/s | 1253 | 1272 |
| compute/kernels-matmul-u32-throughput | 2,048 | 1249 Gops/s | 1248 | 1283 |
| compute/kernels-matmul-u32-throughput | 4,096 | 1203 Gops/s | 1200 | 1224 |
| compute/kernels-min-f32-throughput | 65,536 | 1.159e+09 elements/s | 1.163e+09 | 1.21e+09 |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.863e+10 elements/s | 1.832e+10 | 1.924e+10 |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.23e+10 elements/s | 5.229e+10 | 5.241e+10 |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.359e+10 elements/s | 5.351e+10 | 5.382e+10 |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.34e+09 elements/s | 1.335e+09 | 1.389e+09 |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 2.065e+10 elements/s | 2.048e+10 | 2.141e+10 |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.023e+10 elements/s | 1.02e+10 | 1.033e+10 |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.32e+09 elements/s | 1.331e+09 | 1.385e+09 |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.081e+10 elements/s | 2.076e+10 | 2.176e+10 |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.521e+10 elements/s | 5.522e+10 | 5.559e+10 |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.922e+10 elements/s | 5.912e+10 | 5.956e+10 |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.355e+09 elements/s | 1.362e+09 | 1.41e+09 |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.112e+10 elements/s | 2.078e+10 | 2.295e+10 |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.978e+10 elements/s | 2.974e+10 | 2.988e+10 |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.015e+10 elements/s | 3.016e+10 | 3.041e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.194e+09 elements/s | 1.194e+09 | 1.24e+09 |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.911e+10 elements/s | 1.89e+10 | 1.955e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.518e+10 elements/s | 1.516e+10 | 1.525e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.524e+10 elements/s | 1.525e+10 | 1.535e+10 |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 2.858e+07 elements/s | 2.851e+07 | 2.914e+07 |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 3.86e+08 elements/s | 3.749e+08 | 3.887e+08 |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 2.835e+08 elements/s | 2.833e+08 | 2.916e+08 |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 1.817e+08 elements/s | 1.814e+08 | 1.908e+08 |
| compute/kernels-sort-u32-throughput | 16,384 | 2.941e+07 keys/s | 2.945e+07 | 3.021e+07 |
| compute/kernels-sort-u32-throughput | 262,144 | 4.28e+08 keys/s | 4.28e+08 | 4.302e+08 |
| compute/kernels-sort-u32-throughput | 2,097,152 | 5.686e+08 keys/s | 5.544e+08 | 5.83e+08 |
| compute/kernels-sort-u32-throughput | 16,777,216 | 2.322e+08 keys/s | 2.326e+08 | 2.529e+08 |
| compute/kernels-sum-f32-throughput | 65,536 | 9.907e+08 elements/s | 7.807e+08 | 1.223e+09 |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.874e+10 elements/s | 1.849e+10 | 1.978e+10 |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.734e+10 elements/s | 4.719e+10 | 4.738e+10 |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.838e+10 elements/s | 4.834e+10 | 4.856e+10 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 1,048,576 | 9.372e+09 elements/s | 9.345e+09 | 9.474e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 8,388,608 | 4.886e+09 elements/s | 4.85e+09 | 4.911e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 16,777,216 | 4.582e+09 elements/s | 4.566e+09 | 4.613e+09 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.293e+10 elements/s | 1.498e+10 | 2.168e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.814e+10 elements/s | 3.815e+10 | 3.89e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.969e+10 elements/s | 3.969e+10 | 4.004e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 256 | 1.102e+10 elements/s | 1.106e+10 | 1.15e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 1,024 | 1.026e+10 elements/s | 1.025e+10 | 1.031e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 2,048 | 9.942e+09 elements/s | 9.88e+09 | 1.012e+10 |
| compute/ndarray-contiguous-cpu-f32-throughput | 256 | 3.294e+09 elements/s | 3.293e+09 | 3.381e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 1,024 | 2.627e+09 elements/s | 2.634e+09 | 2.668e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 2,048 | 1.805e+09 elements/s | 1.795e+09 | 1.834e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.291e+09 elements/s | 1.237e+09 | 1.351e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.795e+10 elements/s | 1.76e+10 | 1.825e+10 |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.478e+10 elements/s | 1.473e+10 | 1.481e+10 |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.651e+09 elements/s | 4.649e+09 | 4.811e+09 |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.6e+10 elements/s | 3.534e+10 | 3.743e+10 |
| compute/ndarray-max-gpu-u16-throughput | 256 | 9.025e+10 elements/s | 9.008e+10 | 9.041e+10 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 256 | 1.892e+08 elements/s | 1.886e+08 | 1.902e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 1,024 | 1.936e+08 elements/s | 1.933e+08 | 1.94e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 4,096 | 2.219e+08 elements/s | 2.215e+08 | 2.232e+08 |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.291e+09 elements/s | 1.203e+09 | 1.331e+09 |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.137e+10 elements/s | 1.15e+10 | 1.261e+10 |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.801e+10 elements/s | 2.803e+10 | 2.839e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.807e+08 elements/s | 9.734e+08 | 1.055e+09 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.435e+10 elements/s | 1.389e+10 | 1.472e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.797e+10 elements/s | 1.793e+10 | 1.816e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 3.315e+09 elements/s | 2.909e+09 | 3.547e+09 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.909e+10 elements/s | 1.91e+10 | 1.917e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.242e+10 elements/s | 2.241e+10 | 2.261e+10 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.626e+08 elements/s | 4.622e+08 | 4.638e+08 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 7.994e+09 elements/s | 8.005e+09 | 8.051e+09 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.115e+10 elements/s | 1.116e+10 | 1.126e+10 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 64 | 6.082e+07 elements/s | 6.074e+07 | 6.127e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 128 | 6.303e+07 elements/s | 6.298e+07 | 6.348e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 256 | 6.394e+07 elements/s | 6.371e+07 | 6.433e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 128 | 9.118e+07 elements/s | 9.122e+07 | 9.21e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 256 | 9.389e+07 elements/s | 9.378e+07 | 9.438e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 512 | 9.511e+07 elements/s | 9.502e+07 | 9.559e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 16 | 5.543e+07 elements/s | 5.527e+07 | 5.595e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 32 | 5.647e+07 elements/s | 5.547e+07 | 5.681e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 64 | 5.643e+07 elements/s | 5.634e+07 | 5.681e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 16 | 8.587e+07 elements/s | 8.552e+07 | 8.653e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 32 | 9.014e+07 elements/s | 8.996e+07 | 9.048e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 64 | 9.053e+07 elements/s | 9.045e+07 | 9.131e+07 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 2.053e+09 elements/s | 1.944e+09 | 2.172e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.868e+09 elements/s | 4.866e+09 | 4.973e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.048e+10 elements/s | 1.047e+10 | 1.072e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 3.561e+09 elements/s | 2.855e+09 | 4.045e+09 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.024e+10 elements/s | 1.021e+10 | 1.079e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.602e+10 elements/s | 1.599e+10 | 1.612e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.951e+09 elements/s | 3.667e+09 | 4.173e+09 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.134e+10 elements/s | 1.132e+10 | 1.143e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.155e+10 elements/s | 1.157e+10 | 1.191e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 4.313e+09 elements/s | 3.929e+09 | 4.506e+09 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.253e+10 elements/s | 1.247e+10 | 1.265e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.297e+10 elements/s | 1.302e+10 | 1.322e+10 |
| compute/ndarray-sum-cpu-f32-throughput | 256 | 1.207e+09 elements/s | 1.206e+09 | 1.224e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 1,024 | 1.184e+09 elements/s | 1.182e+09 | 1.189e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 4,096 | 1.605e+09 elements/s | 1.602e+09 | 1.625e+09 |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 9.318e+08 elements/s | 8.08e+08 | 9.688e+08 |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.139e+10 elements/s | 2.111e+10 | 2.207e+10 |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.669e+10 elements/s | 5.663e+10 | 5.683e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.624e+08 elements/s | 9.486e+08 | 9.794e+08 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.954e+10 elements/s | 1.931e+10 | 1.972e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.668e+10 elements/s | 5.663e+10 | 5.695e+10 |
| compute/ndarray-var-cpu-f32-throughput | 256 | 6.008e+08 elements/s | 6e+08 | 6.045e+08 |
| compute/ndarray-var-cpu-f32-throughput | 1,024 | 5.845e+08 elements/s | 5.821e+08 | 5.876e+08 |
| compute/ndarray-var-cpu-f32-throughput | 4,096 | 7.872e+08 elements/s | 7.837e+08 | 7.916e+08 |
| compute/ndarray-var-gpu-f32-throughput | 256 | 2.332e+08 elements/s | 2.993e+08 | 5.718e+08 |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.39e+10 elements/s | 1.379e+10 | 1.463e+10 |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.817e+10 elements/s | 2.818e+10 | 2.837e+10 |
| compute/readbackring-read-throughput | 262,144 | 1.594e+08 bytes/s | 1.541e+08 | 2.02e+08 |
| compute/readbackring-read-throughput | 1,048,576 | 3.175e+08 bytes/s | 3.196e+08 | 3.696e+08 |
| compute/readbackring-read-throughput | 8,388,608 | 1.919e+09 bytes/s | 1.854e+09 | 2.002e+09 |
| compute/storagebuffer-write-throughput | 65,536 | 3.411e+09 bytes/s | 3.378e+09 | 3.46e+09 |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.084e+09 bytes/s | 4.075e+09 | 4.152e+09 |
| compute/storagebuffer-write-throughput | 8,388,608 | 6.02e+09 bytes/s | 6.024e+09 | 6.209e+09 |
| gltf/accessors-read-interleaved-vec3-throughput | 262,144 | 1.331e+08 elements/s | 1.336e+08 | 1.384e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 1,048,576 | 1.27e+08 elements/s | 1.257e+08 | 1.314e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 4,194,304 | 1.242e+08 elements/s | 1.223e+08 | 1.29e+08 |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.139 ms | 2.203 | 2.679 |
| interact/renderer-pointcloud-pick-latency | 262,144 | 3.087 ms | 3.087 | 3.442 |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.669e+09 bytes/s | 8.534e+09 | 8.809e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.692e+09 bytes/s | 2.88e+09 | 3.246e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.735e+09 bytes/s | 4.243e+09 | 4.876e+09 |
| interop/python-from-cpundarray-throughput | 1,048,576 | 3.759e+10 bytes/s | 3.755e+10 | 3.813e+10 |
| interop/python-from-cpundarray-throughput | 4,194,304 | 3.242e+10 bytes/s | 3.23e+10 | 3.371e+10 |
| interop/python-from-cpundarray-throughput | 16,777,216 | 1.975e+10 bytes/s | 1.966e+10 | 2.01e+10 |
| interop/python-from-gpundarray-throughput | 16,777,216 | 5.129e+09 bytes/s | 5.132e+09 | 5.378e+09 |
| interop/python-from-gpundarray-throughput | 25,165,824 | 5.251e+09 bytes/s | 5.199e+09 | 5.313e+09 |
| interop/python-from-gpundarray-throughput | 33,554,432 | 5.23e+09 bytes/s | 5.242e+09 | 5.397e+09 |
| interop/python-to-cpundarray-fortran-throughput | 1,048,576 | 3.727e+10 bytes/s | 3.732e+10 | 3.782e+10 |
| interop/python-to-cpundarray-fortran-throughput | 4,194,304 | 3.176e+10 bytes/s | 3.179e+10 | 3.25e+10 |
| interop/python-to-cpundarray-fortran-throughput | 16,777,216 | 1.979e+10 bytes/s | 1.979e+10 | 2.014e+10 |
| interop/python-to-cpundarray-throughput | 1,048,576 | 3.758e+10 bytes/s | 3.771e+10 | 3.837e+10 |
| interop/python-to-cpundarray-throughput | 4,194,304 | 3.203e+10 bytes/s | 3.15e+10 | 3.232e+10 |
| interop/python-to-cpundarray-throughput | 16,777,216 | 1.989e+10 bytes/s | 1.977e+10 | 2.017e+10 |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.582e+08 bytes/s | 8.393e+08 | 9.239e+08 |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 9.584e+08 bytes/s | 1.054e+09 | 1.341e+09 |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.33e+09 bytes/s | 1.317e+09 | 1.368e+09 |
| interop/python-to-gpundarray-throughput | 1,048,576 | 3.525e+09 bytes/s | 3.515e+09 | 3.7e+09 |
| interop/python-to-gpundarray-throughput | 4,194,304 | 8.497e+09 bytes/s | 8.367e+09 | 1.064e+10 |
| interop/python-to-gpundarray-throughput | 16,777,216 | 9.56e+09 bytes/s | 8.309e+09 | 9.927e+09 |
| interop/webassembly-view-copy-throughput | 1,048,576 | 38.13 GB/s | 38.09 | 38.91 |
| interop/webassembly-view-copy-throughput | 4,194,304 | 32.39 GB/s | 32.31 | 33.18 |
| interop/webassembly-view-copy-throughput | 16,777,216 | 20.1 GB/s | 20.04 | 20.32 |
| math/mat4-mul-throughput | 10,000 | 2.387e+06 operations/s | 2.373e+06 | 2.408e+06 |
| math/mat4-mul-throughput | 100,000 | 2.347e+06 operations/s | 2.353e+06 | 2.406e+06 |
| math/mat4-mul-throughput | 500,000 | 2.382e+06 operations/s | 2.378e+06 | 2.399e+06 |
| math/mat4d-mul-throughput | 250,000 | 1.321e+08 operations/s | 1.317e+08 | 1.334e+08 |
| math/mat4d-mul-throughput | 1,000,000 | 1.328e+08 operations/s | 1.306e+08 | 1.34e+08 |
| math/mat4d-mul-throughput | 4,000,000 | 1.323e+08 operations/s | 1.304e+08 | 1.341e+08 |
| math/mat4f-mul-throughput | 250,000 | 1.857e+08 operations/s | 1.852e+08 | 1.868e+08 |
| math/mat4f-mul-throughput | 1,000,000 | 1.855e+08 operations/s | 1.853e+08 | 1.87e+08 |
| math/mat4f-mul-throughput | 4,000,000 | 1.863e+08 operations/s | 1.857e+08 | 1.87e+08 |
| math/transform-set-position-update-all-throughput | 8,192 | 3.918e+07 transforms/s | 3.917e+07 | 4.027e+07 |
| math/transform-set-position-update-all-throughput | 32,768 | 3.968e+07 transforms/s | 3.928e+07 | 4.02e+07 |
| math/transform-set-position-update-all-throughput | 65,536 | 3.517e+07 transforms/s | 3.56e+07 | 3.732e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.331e+07 instances/s | 6.314e+07 | 6.491e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.466e+07 instances/s | 6.452e+07 | 6.519e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.454e+07 instances/s | 9.465e+07 | 9.642e+07 |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.268e+08 cells/s | 3.319e+08 | 3.744e+08 |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.149e+08 cells/s | 4.711e+08 | 5.523e+08 |
| objects/latticespace-set-data-upload-throughput | 524,288 | 5.974e+08 cells/s | 5.471e+08 | 6.299e+08 |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.651e+07 nodes/s | 7.135e+07 | 7.855e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.508e+07 nodes/s | 8.45e+07 | 8.813e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.108e+08 nodes/s | 1.078e+08 | 1.129e+08 |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.511e+08 points/s | 2.498e+08 | 2.524e+08 |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.611e+08 points/s | 2.607e+08 | 2.622e+08 |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.905e+08 points/s | 3.892e+08 | 3.941e+08 |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 6.001e+07 splats/s | 5.894e+07 | 6.305e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.304e+07 splats/s | 6.145e+07 | 6.499e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.549e+07 splats/s | 9.492e+07 | 9.652e+07 |
| render/renderer-antialias-render-frame | 1,280 | 0.1006 ms/frame | 0.1028 | 0.1148 |
| render/renderer-antialias-render-frame | 2,400 | 0.3566 ms/frame | 0.357 | 0.3595 |
| render/renderer-antialias-render-frame | 3,200 | 0.6554 ms/frame | 0.6647 | 0.6853 |
| render/renderer-data-material-render-frame | 262,144 | 0.1086 ms/frame | 0.1093 | 0.1124 |
| render/renderer-data-material-render-frame | 2,097,152 | 0.5714 ms/frame | 0.5734 | 0.5809 |
| render/renderer-data-material-render-frame | 8,388,608 | 2.315 ms/frame | 2.322 | 2.367 |
| render/renderer-directional-shadows-render-frame | 8 | 0.09609 ms/frame | 0.1048 | 0.1357 |
| render/renderer-directional-shadows-render-frame | 128 | 0.1117 ms/frame | 0.1098 | 0.1153 |
| render/renderer-directional-shadows-render-frame | 512 | 0.3212 ms/frame | 0.3231 | 0.3412 |
| render/renderer-frustum-culling-render-frame | 128 | 0.06992 ms/frame | 0.06938 | 0.07379 |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.1588 ms/frame | 0.16 | 0.1688 |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.5598 ms/frame | 0.567 | 0.5952 |
| render/renderer-glyphfield-render-frame | 16,384 | 0.4422 ms/frame | 0.4257 | 0.4469 |
| render/renderer-glyphfield-render-frame | 131,072 | 3.42 ms/frame | 3.286 | 3.492 |
| render/renderer-glyphfield-render-frame | 524,288 | 13.61 ms/frame | 13 | 13.85 |
| render/renderer-latticespace-render-frame | 32,768 | 0.2523 ms/frame | 0.2544 | 0.2731 |
| render/renderer-latticespace-render-frame | 262,144 | 1.295 ms/frame | 1.299 | 1.323 |
| render/renderer-latticespace-render-frame | 1,000,000 | 4.594 ms/frame | 4.591 | 4.677 |
| render/renderer-many-meshes-render-frame | 64 | 0.06796 ms/frame | 0.06777 | 0.07199 |
| render/renderer-many-meshes-render-frame | 1,024 | 0.1107 ms/frame | 0.1108 | 0.1175 |
| render/renderer-many-meshes-render-frame | 4,096 | 0.3713 ms/frame | 0.3744 | 0.3918 |
| render/renderer-many-pointclouds-render-frame | 16 | 0.08712 ms/frame | 0.08633 | 0.09448 |
| render/renderer-many-pointclouds-render-frame | 256 | 0.3867 ms/frame | 0.3919 | 0.4203 |
| render/renderer-many-pointclouds-render-frame | 1,024 | 1.365 ms/frame | 1.359 | 1.414 |
| render/renderer-mesh-render-frame | 262,144 | 0.1274 ms/frame | 0.1658 | 0.2471 |
| render/renderer-mesh-render-frame | 2,097,152 | 0.575 ms/frame | 0.5744 | 0.5817 |
| render/renderer-mesh-render-frame | 8,388,608 | 2.321 ms/frame | 2.324 | 2.352 |
| render/renderer-mixed-materials-render-frame | 64 | 0.08091 ms/frame | 0.0813 | 0.08987 |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.1592 ms/frame | 0.1597 | 0.1673 |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.5547 ms/frame | 0.5569 | 0.5764 |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.5038 ms/frame | 0.5032 | 0.5076 |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 1.897 ms/frame | 1.899 | 1.919 |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 9.008 ms/frame | 8.982 | 9.197 |
| render/renderer-nodelink-render-frame | 1,024 | 0.1048 ms/frame | 0.1093 | 0.1347 |
| render/renderer-nodelink-render-frame | 16,384 | 1.348 ms/frame | 1.331 | 1.358 |
| render/renderer-nodelink-render-frame | 65,536 | 4.843 ms/frame | 4.841 | 4.878 |
| render/renderer-occlusion-culling-render-frame | 64 | 0.07437 ms/frame | 0.07492 | 0.08199 |
| render/renderer-occlusion-culling-render-frame | 512 | 0.2858 ms/frame | 0.2863 | 0.2945 |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.155 ms/frame | 1.188 | 1.486 |
| render/renderer-pointcloud-render-frame | 65,536 | 0.1051 ms/frame | 0.1054 | 0.108 |
| render/renderer-pointcloud-render-frame | 262,144 | 0.356 ms/frame | 0.3569 | 0.3629 |
| render/renderer-pointcloud-render-frame | 1,048,576 | 1.374 ms/frame | 1.374 | 1.387 |
| render/renderer-splatfield-render-frame | 65,536 | 0.235 ms/frame | 0.2352 | 0.2375 |
| render/renderer-splatfield-render-frame | 262,144 | 0.9978 ms/frame | 0.9985 | 1.011 |
| render/renderer-splatfield-render-frame | 1,048,576 | 1.679 ms/frame | 1.68 | 1.715 |
| render/renderer-transmission-mesh-render-frame | 16 | 0.1034 ms/frame | 0.1064 | 0.1234 |
| render/renderer-transmission-mesh-render-frame | 256 | 0.2216 ms/frame | 0.2226 | 0.233 |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.5659 ms/frame | 0.5733 | 0.6071 |
| render/renderer-transparent-mesh-render-frame | 64 | 0.09986 ms/frame | 0.0999 | 0.1078 |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.5246 ms/frame | 0.5249 | 0.5441 |
| render/renderer-transparent-mesh-render-frame | 4,096 | 2.077 ms/frame | 2.078 | 2.122 |
| scaling/scale-service-percentile-stats-latency | 65,536 | 6.614 ms | 6.295 | 7.369 |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 7.407 ms | 7.378 | 8.652 |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 13.38 ms | 13.7 | 15.49 |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 19.69 ms | 19.73 | 22.06 |

## Measurement quality

Cases are listed when the interquartile range exceeds 10% of the median, the spread of round medians exceeds 10%, the drift within a round exceeds 10%, or more than 10% of the samples are outliers.

- compute/compute-create-pipeline-latency (8): IQR 14.4%, round spread 5.8%, drift 3.5%, 4 outliers
- compute/compute-create-pipeline-latency (32): IQR 11.3%, round spread 6.1%, drift 3.9%, 1 outlier
- compute/compute-dispatch-batch-throughput (256): IQR 1.1%, round spread 1.7%, drift 4.0%, 2 outliers
- compute/cpundarray-index-get-set-throughput (1,048,576): IQR 0.9%, round spread 0.2%, drift 1.1%, 2 outliers
- compute/cpundarray-upload-to-gpu-throughput (33,554,432): IQR 16.1%, round spread 16.2%, drift 3.0%, 6 outliers
- compute/kernels-argmax-f32-throughput (65,536): IQR 4.2%, round spread 4.8%, drift 7.1%, 2 outliers
- compute/kernels-argmax-f32-throughput (1,048,576): IQR 3.7%, round spread 3.0%, drift 5.3%, 2 outliers
- compute/kernels-argmax-f32-throughput (8,388,608): IQR 0.4%, round spread 0.2%, drift 1.1%, 3 outliers
- compute/kernels-argmin-f32-throughput (8,388,608): IQR 1.2%, round spread 2.6%, drift 0.9%, 6 outliers
- compute/kernels-dot-f32-throughput (1,048,576): IQR 1.9%, round spread 0.5%, drift 2.1%, 2 outliers
- compute/kernels-histogram-u32-throughput (65,536): IQR 3.0%, round spread 3.9%, drift 4.1%, 2 outliers
- compute/kernels-histogram-u32-throughput (1,048,576): IQR 5.9%, round spread 3.6%, drift 11.0%, 1 outlier
- compute/kernels-lu-factor-f32-n-throughput (32): IQR 5.2%, round spread 3.2%, drift 6.4%, 3 outliers
- compute/kernels-lu-solve-c64-batch-throughput (4): IQR 0.3%, round spread 0.4%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-c64-n-throughput (256): IQR 0.5%, round spread 0.4%, drift 0.3%, 3 outliers
- compute/kernels-lu-solve-f32-batch-throughput (1): IQR 0.1%, round spread 0.0%, drift 0.0%, 2 outliers
- compute/kernels-lu-solve-f32-batch-throughput (128): IQR 0.2%, round spread 0.3%, drift 0.3%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (32): IQR 6.7%, round spread 6.0%, drift 4.4%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (64): IQR 0.4%, round spread 0.3%, drift 0.3%, 3 outliers
- compute/kernels-matmul-c64-throughput (256): IQR 1.2%, round spread 1.5%, drift 1.4%, 2 outliers
- compute/kernels-matmul-encoded-f32-throughput (128): IQR 5.0%, round spread 4.7%, drift 7.9%, 5 outliers
- compute/kernels-matmul-f32-throughput (128): IQR 2.7%, round spread 1.4%, drift 20.4%, 3 outliers
- compute/kernels-matmul-f32-throughput (512): IQR 0.2%, round spread 0.1%, drift 0.4%, 2 outliers
- compute/kernels-matmul-u32-throughput (128): IQR 3.2%, round spread 3.0%, drift 1.6%, 2 outliers
- compute/kernels-matmul-u32-throughput (256): IQR 3.8%, round spread 0.7%, drift 4.6%, 3 outliers
- compute/kernels-min-f32-throughput (65,536): IQR 1.5%, round spread 1.6%, drift 2.3%, 2 outliers
- compute/kernels-scale-extract-f32-throughput (1,048,576): IQR 3.9%, round spread 2.1%, drift 12.4%, 1 outlier
- compute/kernels-scale-histogram-f32-throughput (8,388,608): IQR 0.3%, round spread 0.4%, drift 0.5%, 3 outliers
- compute/kernels-scale-remap-f32-throughput (1,048,576): IQR 5.0%, round spread 2.9%, drift 3.5%, 2 outliers
- compute/kernels-scale-remap-f32-throughput (8,388,608): IQR 0.2%, round spread 0.2%, drift 0.1%, 3 outliers
- compute/kernels-sort-pairs-u32-throughput (262,144): IQR 1.2%, round spread 0.5%, drift 2.2%, 3 outliers
- compute/kernels-sort-pairs-u32-throughput (2,097,152): IQR 1.6%, round spread 0.5%, drift 6.7%, 3 outliers
- compute/kernels-sort-pairs-u32-throughput (16,777,216): IQR 2.2%, round spread 1.7%, drift 1.3%, 2 outliers
- compute/kernels-sort-u32-throughput (16,777,216): IQR 3.1%, round spread 2.2%, drift 5.1%, 2 outliers
- compute/kernels-sum-f32-throughput (65,536): IQR 77.0%, round spread 60.1%, drift 157.6%, 0 outliers
- compute/kernels-sum-f32-throughput (1,048,576): IQR 2.4%, round spread 2.5%, drift 13.2%, 3 outliers
- compute/kernels-sum-f32-throughput (8,388,608): IQR 0.7%, round spread 0.1%, drift 1.1%, 6 outliers
- compute/ndarray-cast-cpu-u8-f32-throughput (1,048,576): IQR 1.1%, round spread 0.6%, drift 4.3%, 2 outliers
- compute/ndarray-cast-cpu-u8-f32-throughput (8,388,608): IQR 1.3%, round spread 0.9%, drift 0.5%, 4 outliers
- compute/ndarray-cast-cpu-u8-f32-throughput (16,777,216): IQR 0.7%, round spread 0.4%, drift 2.7%, 2 outliers
- compute/ndarray-cast-gpu-u8-f32-throughput (1,048,576): IQR 69.3%, round spread 51.5%, drift 81.5%, 0 outliers
- compute/ndarray-contiguous-cpu-f32-throughput (256): IQR 1.3%, round spread 1.9%, drift 1.5%, 2 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (256): IQR 5.7%, round spread 13.4%, drift 28.3%, 3 outliers
- compute/ndarray-max-gpu-u16-throughput (128): IQR 3.0%, round spread 3.1%, drift 4.4%, 2 outliers
- compute/ndarray-max-gpu-u16-throughput (256): IQR 0.6%, round spread 0.8%, drift 0.1%, 4 outliers
- compute/ndarray-normalize-cpu-zscore-f32-throughput (1,024): IQR 0.4%, round spread 0.3%, drift 0.4%, 2 outliers
- compute/ndarray-normalize-gpu-f32-throughput (256): IQR 13.6%, round spread 12.6%, drift 9.6%, 4 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (64): IQR 30.4%, round spread 9.8%, drift 43.2%, 2 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (128): IQR 0.2%, round spread 0.1%, drift 0.3%, 2 outliers
- compute/ndarray-resize-cpu-cubic-antialias-f32-throughput (256): IQR 0.7%, round spread 1.1%, drift 2.2%, 4 outliers
- compute/ndarray-resize-cpu-tricubic-f32-throughput (32): IQR 2.0%, round spread 1.8%, drift 10.9%, 2 outliers
- compute/ndarray-resize-cpu-tricubic-f32-throughput (64): IQR 0.6%, round spread 0.7%, drift 0.5%, 2 outliers
- compute/ndarray-resize-gpu-cubic-antialias-f32-throughput (128): IQR 3.6%, round spread 0.6%, drift 32.0%, 4 outliers
- compute/ndarray-resize-gpu-linear-f32-throughput (256): IQR 59.5%, round spread 58.5%, drift 45.4%, 0 outliers
- compute/ndarray-resize-gpu-tricubic-f32-throughput (32): IQR 12.7%, round spread 7.5%, drift 24.5%, 2 outliers
- compute/ndarray-resize-gpu-trilinear-f32-throughput (32): IQR 12.4%, round spread 1.5%, drift 27.1%, 4 outliers
- compute/ndarray-sum-cpu-f32-throughput (1,024): IQR 0.5%, round spread 0.2%, drift 0.5%, 2 outliers
- compute/ndarray-sum-gpu-f32-throughput (256): IQR 4.5%, round spread 4.1%, drift 10.0%, 3 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (256): IQR 3.8%, round spread 5.1%, drift 5.9%, 3 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (1,024): IQR 2.3%, round spread 1.8%, drift 1.2%, 4 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (4,096): IQR 0.3%, round spread 0.3%, drift 0.4%, 2 outliers
- compute/ndarray-var-cpu-f32-throughput (4,096): IQR 1.1%, round spread 1.5%, drift 1.5%, 2 outliers
- compute/ndarray-var-gpu-f32-throughput (256): IQR 125.2%, round spread 86.5%, drift 195.4%, 5 outliers
- compute/ndarray-var-gpu-f32-throughput (1,024): IQR 8.2%, round spread 4.3%, drift 10.9%, 0 outliers
- compute/readbackring-read-throughput (262,144): IQR 35.1%, round spread 33.8%, drift 41.6%, 0 outliers
- compute/readbackring-read-throughput (1,048,576): IQR 11.6%, round spread 6.6%, drift 10.9%, 0 outliers
- compute/readbackring-read-throughput (8,388,608): IQR 4.4%, round spread 4.1%, drift 17.7%, 3 outliers
- gltf/accessors-read-interleaved-vec3-throughput (4,194,304): IQR 4.8%, round spread 2.2%, drift 6.0%, 2 outliers
- interact/renderer-pointcloud-pick-latency (65,536): IQR 22.2%, round spread 24.2%, drift 5.3%, 0 outliers
- interop/python-copyinto-gpundarray-view-throughput (4,194,304): IQR 18.8%, round spread 20.7%, drift 9.7%, 6 outliers
- interop/python-copyinto-gpundarray-view-throughput (16,777,216): IQR 26.5%, round spread 26.9%, drift 2.1%, 8 outliers
- interop/python-to-cpundarray-throughput (4,194,304): IQR 3.8%, round spread 5.6%, drift 3.8%, 3 outliers
- interop/python-to-gpundarray-strided-throughput (1,048,576): IQR 7.8%, round spread 6.9%, drift 10.5%, 2 outliers
- interop/python-to-gpundarray-strided-throughput (4,194,304): IQR 26.9%, round spread 1.9%, drift 2.4%, 5 outliers
- interop/python-to-gpundarray-throughput (4,194,304): IQR 46.0%, round spread 47.8%, drift 8.4%, 0 outliers
- interop/python-to-gpundarray-throughput (16,777,216): IQR 41.3%, round spread 41.3%, drift 4.0%, 6 outliers
- math/mat4d-mul-throughput (1,000,000): IQR 2.9%, round spread 2.8%, drift 0.4%, 4 outliers
- math/mat4f-mul-throughput (250,000): IQR 0.5%, round spread 0.4%, drift 2.0%, 3 outliers
- math/mat4f-mul-throughput (4,000,000): IQR 0.4%, round spread 0.4%, drift 1.1%, 3 outliers
- objects/latticespace-set-data-upload-throughput (16,384): IQR 21.1%, round spread 5.8%, drift 18.8%, 0 outliers
- objects/latticespace-set-data-upload-throughput (131,072): IQR 26.8%, round spread 12.7%, drift 27.1%, 0 outliers
- objects/latticespace-set-data-upload-throughput (524,288): IQR 27.4%, round spread 11.6%, drift 18.7%, 4 outliers
- objects/nodelink-update-node-positions-upload-throughput (16,384): IQR 12.0%, round spread 3.9%, drift 9.4%, 4 outliers
- objects/nodelink-update-node-positions-upload-throughput (524,288): IQR 5.5%, round spread 2.2%, drift 6.8%, 2 outliers
- objects/pointcloud-set-data-upload-throughput (16,384): IQR 0.9%, round spread 0.9%, drift 2.5%, 2 outliers
- objects/splatfield-refresh-wasm-upload-throughput (16,384): IQR 5.6%, round spread 6.6%, drift 8.8%, 2 outliers
- objects/splatfield-refresh-wasm-upload-throughput (131,072): IQR 3.8%, round spread 4.1%, drift 26.1%, 2 outliers
- render/renderer-antialias-render-frame (1,280): IQR 5.9%, round spread 2.2%, drift 15.3%, 1 outlier
- render/renderer-data-material-render-frame (262,144): IQR 1.2%, round spread 1.6%, drift 0.4%, 5 outliers
- render/renderer-data-material-render-frame (8,388,608): IQR 0.9%, round spread 0.9%, drift 1.0%, 3 outliers
- render/renderer-directional-shadows-render-frame (8): IQR 23.1%, round spread 5.2%, drift 28.8%, 4 outliers
- render/renderer-directional-shadows-render-frame (512): IQR 1.3%, round spread 1.4%, drift 6.5%, 2 outliers
- render/renderer-frustum-culling-render-frame (128): IQR 8.3%, round spread 10.2%, drift 3.6%, 0 outliers
- render/renderer-frustum-culling-render-frame (2,048): IQR 1.8%, round spread 0.8%, drift 6.6%, 2 outliers
- render/renderer-frustum-culling-render-frame (8,192): IQR 4.1%, round spread 5.2%, drift 1.6%, 3 outliers
- render/renderer-glyphfield-render-frame (16,384): IQR 11.8%, round spread 12.1%, drift 1.1%, 6 outliers
- render/renderer-glyphfield-render-frame (131,072): IQR 14.2%, round spread 14.7%, drift 1.0%, 6 outliers
- render/renderer-glyphfield-render-frame (524,288): IQR 14.8%, round spread 15.2%, drift 1.5%, 6 outliers
- render/renderer-latticespace-render-frame (32,768): IQR 2.2%, round spread 1.1%, drift 10.2%, 0 outliers
- render/renderer-mesh-render-frame (262,144): IQR 95.4%, round spread 100.0%, drift 5.4%, 4 outliers
- render/renderer-mixed-materials-render-frame (64): IQR 5.2%, round spread 6.3%, drift 11.5%, 1 outlier
- render/renderer-nodelink-render-frame (1,024): IQR 2.0%, round spread 2.0%, drift 27.0%, 2 outliers
- render/renderer-nodelink-render-frame (16,384): IQR 4.4%, round spread 4.4%, drift 0.9%, 6 outliers
- render/renderer-occlusion-culling-render-frame (64): IQR 6.1%, round spread 1.1%, drift 17.0%, 0 outliers
- render/renderer-occlusion-culling-render-frame (2,048): IQR 7.2%, round spread 7.4%, drift 9.3%, 2 outliers
- render/renderer-pointcloud-render-frame (262,144): IQR 0.5%, round spread 0.8%, drift 0.6%, 2 outliers
- render/renderer-transparent-mesh-render-frame (64): IQR 7.0%, round spread 1.1%, drift 8.8%, 2 outliers
- scaling/scale-service-percentile-stats-latency (65,536): IQR 11.2%, round spread 9.3%, drift 50.2%, 2 outliers
- scaling/scale-service-percentile-stats-latency (1,048,576): IQR 15.1%, round spread 12.6%, drift 19.7%, 0 outliers
- scaling/scale-service-percentile-stats-latency (8,388,608): IQR 9.7%, round spread 3.1%, drift 16.9%, 2 outliers
- scaling/scale-service-percentile-stats-latency (16,777,216): IQR 8.6%, round spread 12.5%, drift 7.3%, 0 outliers

## GPU timing

| Benchmark | Size | Wall median | GPU median | GPU ÷ wall | GPU IQR |
|---|---:|---:|---:|---:|---:|
| compute/compute-dispatch-batch-throughput | 16 | 2.987e+05 dispatches/s | 3.119e+05 dispatches/s | 1.04 | 8.9% |
| compute/compute-dispatch-batch-throughput | 256 | 1.092e+06 dispatches/s | 1.108e+06 dispatches/s | 1.01 | 1.9% |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.117e+06 dispatches/s | 1.134e+06 dispatches/s | 1.02 | 0.7% |
| compute/kernels-add-f32-throughput | 65,536 | 17.48 GB/s | 18.22 GB/s | 1.04 | 2.9% |
| compute/kernels-add-f32-throughput | 1,048,576 | 280.8 GB/s | 289.1 GB/s | 1.03 | 3.7% |
| compute/kernels-add-f32-throughput | 8,388,608 | 242.9 GB/s | 247.2 GB/s | 1.02 | 0.2% |
| compute/kernels-add-f32-throughput | 16,777,216 | 245.4 GB/s | 250.2 GB/s | 1.02 | 0.2% |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.218e+09 elements/s | 1.283e+09 elements/s | 1.05 | 6.2% |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.901e+10 elements/s | 1.987e+10 elements/s | 1.05 | 6.4% |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.234e+10 elements/s | 5.307e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.357e+10 elements/s | 5.4e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.218e+09 elements/s | 1.273e+09 elements/s | 1.05 | 4.8% |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.89e+10 elements/s | 1.965e+10 elements/s | 1.04 | 5.6% |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.242e+10 elements/s | 5.299e+10 elements/s | 1.01 | 1.4% |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.347e+10 elements/s | 5.394e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-axpy-f32-throughput | 65,536 | 16.3 GB/s | 16.97 GB/s | 1.04 | 2.4% |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 249.2 GB/s | 260.7 GB/s | 1.05 | 4.9% |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 242.4 GB/s | 246.9 GB/s | 1.02 | 0.3% |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 244.4 GB/s | 250.2 GB/s | 1.02 | 0.3% |
| compute/kernels-compact-f32-throughput | 8,388,608 | 7.987e+09 elements/s | 8.254e+09 elements/s | 1.03 | 0.4% |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.145e+09 elements/s | 8.325e+09 elements/s | 1.02 | 0.5% |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.208e+09 elements/s | 7.333e+09 elements/s | 1.02 | 2.2% |
| compute/kernels-compact-u32-throughput | 8,388,608 | 7.978e+09 elements/s | 8.261e+09 elements/s | 1.04 | 0.2% |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.1e+09 elements/s | 8.324e+09 elements/s | 1.03 | 0.3% |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.136e+09 elements/s | 7.21e+09 elements/s | 1.01 | 2.1% |
| compute/kernels-dot-f32-throughput | 65,536 | 1.203e+09 elements/s | 1.259e+09 elements/s | 1.05 | 4.3% |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.941e+10 elements/s | 2.027e+10 elements/s | 1.04 | 1.8% |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.817e+10 elements/s | 2.856e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.888e+10 elements/s | 2.926e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.411e+09 elements/s | 1.448e+09 elements/s | 1.03 | 2.2% |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.161e+10 elements/s | 2.278e+10 elements/s | 1.05 | 4.3% |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.59e+10 elements/s | 5.676e+10 elements/s | 1.02 | 0.3% |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 5.965e+10 elements/s | 6.038e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.496 GFLOP/s | 5.592 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 10.93 GFLOP/s | 11.1 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.68 GFLOP/s | 22.01 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.31 GFLOP/s | 43.98 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.24 GFLOP/s | 87.64 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 141 GFLOP/s | 143.3 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 261.3 GFLOP/s | 264.8 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 383.1 GFLOP/s | 390.9 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 4.077 GFLOP/s | 4.205 GFLOP/s | 1.03 | 4.3% |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.58 GFLOP/s | 13.67 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.68 GFLOP/s | 22.01 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.66 GFLOP/s | 21.06 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.57 GFLOP/s | 71.59 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 133.8 GFLOP/s | 135.2 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 259.9 GFLOP/s | 264.9 GFLOP/s | 1.02 | 1.7% |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 372.3 GFLOP/s | 385.6 GFLOP/s | 1.04 | 6.9% |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.702 GFLOP/s | 1.735 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.384 GFLOP/s | 3.452 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.758 GFLOP/s | 6.891 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.44 GFLOP/s | 13.72 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 27 GFLOP/s | 27.47 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.68 GFLOP/s | 45.48 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 73.15 GFLOP/s | 74.29 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.1 GFLOP/s | 124.3 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 1.009 GFLOP/s | 1.044 GFLOP/s | 1.03 | 5.6% |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.619 GFLOP/s | 3.654 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.732 GFLOP/s | 6.863 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.524 GFLOP/s | 7.62 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.81 GFLOP/s | 20.06 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.37 GFLOP/s | 37.72 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.56 GFLOP/s | 72 GFLOP/s | 1.02 | 1.4% |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 103.1 GFLOP/s | 106.6 GFLOP/s | 1.03 | 2.0% |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7865 GFLOP/s | 0.7925 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.568 GFLOP/s | 1.579 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.122 GFLOP/s | 3.142 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.244 GFLOP/s | 6.286 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.49 GFLOP/s | 12.57 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.54 GFLOP/s | 24.66 GFLOP/s | 1 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.44 GFLOP/s | 43.79 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.06 GFLOP/s | 69.69 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6476 GFLOP/s | 0.6846 GFLOP/s | 1.06 | 3.3% |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.533 GFLOP/s | 1.554 GFLOP/s | 1.01 | 0.6% |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.119 GFLOP/s | 3.141 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.591 GFLOP/s | 5.632 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.627 GFLOP/s | 8.799 GFLOP/s | 1.02 | 0.9% |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3833 GFLOP/s | 0.3936 GFLOP/s | 1.03 | 0.4% |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2747 GFLOP/s | 0.2796 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2482 GFLOP/s | 0.2523 GFLOP/s | 1.02 | 0.0% |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4943 GFLOP/s | 0.5021 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.9837 GFLOP/s | 0.9988 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.966 GFLOP/s | 1.998 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.941 GFLOP/s | 3.995 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.816 GFLOP/s | 7.921 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.21 GFLOP/s | 15.4 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.4 GFLOP/s | 27.77 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.1682 GFLOP/s | 0.1727 GFLOP/s | 1.03 | 6.4% |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.473 GFLOP/s | 0.4775 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9836 GFLOP/s | 0.9986 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.814 GFLOP/s | 1.835 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.938 GFLOP/s | 2.977 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.1184 GFLOP/s | 0.1215 GFLOP/s | 1.03 | 0.8% |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1188 GFLOP/s | 0.1223 GFLOP/s | 1.03 | 0.4% |
| compute/kernels-matmul-c64-throughput | 128 | 338.2 GFLOP/s | 352.9 GFLOP/s | 1.04 | 2.5% |
| compute/kernels-matmul-c64-throughput | 256 | 2270 GFLOP/s | 2316 GFLOP/s | 1.02 | 1.2% |
| compute/kernels-matmul-c64-throughput | 512 | 2948 GFLOP/s | 2978 GFLOP/s | 1.01 | 1.0% |
| compute/kernels-matmul-c64-throughput | 1,024 | 3010 GFLOP/s | 3063 GFLOP/s | 1.02 | 3.8% |
| compute/kernels-matmul-c64-throughput | 2,048 | 2984 GFLOP/s | 3014 GFLOP/s | 1.01 | 1.7% |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 455.4 GFLOP/s | 471 GFLOP/s | 1.03 | 5.4% |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1061 GFLOP/s | 1072 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1181 GFLOP/s | 1212 GFLOP/s | 1.03 | 2.4% |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1196 GFLOP/s | 1238 GFLOP/s | 1.04 | 3.0% |
| compute/kernels-matmul-f32-throughput | 128 | 83.49 GFLOP/s | 87.93 GFLOP/s | 1.05 | 2.5% |
| compute/kernels-matmul-f32-throughput | 256 | 675.7 GFLOP/s | 708.7 GFLOP/s | 1.05 | 3.8% |
| compute/kernels-matmul-f32-throughput | 512 | 1157 GFLOP/s | 1173 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-matmul-f32-throughput | 1,024 | 1232 GFLOP/s | 1261 GFLOP/s | 1.02 | 1.5% |
| compute/kernels-matmul-f32-throughput | 2,048 | 1215 GFLOP/s | 1257 GFLOP/s | 1.03 | 2.6% |
| compute/kernels-matmul-f32-throughput | 4,096 | 1172 GFLOP/s | 1195 GFLOP/s | 1.02 | 1.2% |
| compute/kernels-matmul-u32-throughput | 128 | 83.55 Gops/s | 87.66 Gops/s | 1.05 | 3.4% |
| compute/kernels-matmul-u32-throughput | 256 | 684.8 Gops/s | 705.9 Gops/s | 1.03 | 3.2% |
| compute/kernels-matmul-u32-throughput | 512 | 1173 Gops/s | 1190 Gops/s | 1.01 | 0.0% |
| compute/kernels-matmul-u32-throughput | 1,024 | 1254 Gops/s | 1284 Gops/s | 1.02 | 1.3% |
| compute/kernels-matmul-u32-throughput | 2,048 | 1249 Gops/s | 1291 Gops/s | 1.03 | 1.1% |
| compute/kernels-matmul-u32-throughput | 4,096 | 1203 Gops/s | 1224 Gops/s | 1.02 | 1.3% |
| compute/kernels-min-f32-throughput | 65,536 | 1.159e+09 elements/s | 1.21e+09 elements/s | 1.04 | 1.6% |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.863e+10 elements/s | 1.942e+10 elements/s | 1.04 | 3.9% |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.23e+10 elements/s | 5.284e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.359e+10 elements/s | 5.416e+10 elements/s | 1.01 | 0.3% |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.34e+09 elements/s | 1.381e+09 elements/s | 1.03 | 3.3% |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 2.065e+10 elements/s | 2.159e+10 elements/s | 1.05 | 1.9% |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.023e+10 elements/s | 1.04e+10 elements/s | 1.02 | 0.3% |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.32e+09 elements/s | 1.404e+09 elements/s | 1.06 | 3.5% |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.081e+10 elements/s | 2.141e+10 elements/s | 1.03 | 4.3% |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.521e+10 elements/s | 5.595e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.922e+10 elements/s | 5.975e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.355e+09 elements/s | 1.42e+09 elements/s | 1.05 | 5.1% |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.112e+10 elements/s | 2.213e+10 elements/s | 1.05 | 7.1% |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.978e+10 elements/s | 2.997e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.015e+10 elements/s | 3.058e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.194e+09 elements/s | 1.256e+09 elements/s | 1.05 | 4.4% |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.911e+10 elements/s | 2.007e+10 elements/s | 1.05 | 4.2% |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.518e+10 elements/s | 1.531e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.524e+10 elements/s | 1.552e+10 elements/s | 1.02 | 0.1% |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 2.858e+07 elements/s | 2.953e+07 elements/s | 1.03 | 1.9% |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 3.86e+08 elements/s | 3.9e+08 elements/s | 1.01 | 0.2% |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 2.835e+08 elements/s | 2.904e+08 elements/s | 1.02 | 2.3% |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 1.817e+08 elements/s | 1.865e+08 elements/s | 1.03 | 2.5% |
| compute/kernels-sort-u32-throughput | 16,384 | 2.941e+07 keys/s | 3.052e+07 keys/s | 1.04 | 2.4% |
| compute/kernels-sort-u32-throughput | 262,144 | 4.28e+08 keys/s | 4.316e+08 keys/s | 1.01 | 0.2% |
| compute/kernels-sort-u32-throughput | 2,097,152 | 5.686e+08 keys/s | 5.808e+08 keys/s | 1.02 | 1.7% |
| compute/kernels-sort-u32-throughput | 16,777,216 | 2.322e+08 keys/s | 2.402e+08 keys/s | 1.03 | 3.7% |
| compute/kernels-sum-f32-throughput | 65,536 | 9.907e+08 elements/s | 1.212e+09 elements/s | 1.22 | 78.4% |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.874e+10 elements/s | 1.958e+10 elements/s | 1.05 | 2.3% |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.734e+10 elements/s | 4.748e+10 elements/s | 1 | 0.1% |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.838e+10 elements/s | 4.877e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.293e+10 elements/s | 1.304e+10 elements/s | 1.01 | 79.5% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.814e+10 elements/s | 3.894e+10 elements/s | 1.02 | 1.3% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.969e+10 elements/s | 4.029e+10 elements/s | 1.02 | 0.2% |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.291e+09 elements/s | 1.351e+09 elements/s | 1.05 | 5.3% |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.795e+10 elements/s | 1.836e+10 elements/s | 1.02 | 5.3% |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.478e+10 elements/s | 1.489e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.651e+09 elements/s | 4.85e+09 elements/s | 1.04 | 2.8% |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.6e+10 elements/s | 3.757e+10 elements/s | 1.04 | 3.5% |
| compute/ndarray-max-gpu-u16-throughput | 256 | 9.025e+10 elements/s | 9.135e+10 elements/s | 1.01 | 0.8% |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.291e+09 elements/s | 1.374e+09 elements/s | 1.06 | 3.3% |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.137e+10 elements/s | 1.188e+10 elements/s | 1.05 | 7.0% |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.801e+10 elements/s | 2.838e+10 elements/s | 1.01 | 0.6% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.807e+08 elements/s | 1.017e+09 elements/s | 1.04 | 6.3% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.435e+10 elements/s | 1.46e+10 elements/s | 1.02 | 6.7% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.797e+10 elements/s | 1.828e+10 elements/s | 1.02 | 0.4% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 3.315e+09 elements/s | 3.535e+09 elements/s | 1.07 | 34.5% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.909e+10 elements/s | 1.936e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.242e+10 elements/s | 2.26e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.626e+08 elements/s | 4.685e+08 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 7.994e+09 elements/s | 8.123e+09 elements/s | 1.02 | 0.1% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.115e+10 elements/s | 1.134e+10 elements/s | 1.02 | 0.3% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 2.053e+09 elements/s | 2.135e+09 elements/s | 1.04 | 5.6% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.868e+09 elements/s | 5.126e+09 elements/s | 1.05 | 1.8% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.048e+10 elements/s | 1.101e+10 elements/s | 1.05 | 0.6% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 3.561e+09 elements/s | 3.795e+09 elements/s | 1.07 | 66.7% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.024e+10 elements/s | 1.071e+10 elements/s | 1.05 | 9.5% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.602e+10 elements/s | 1.621e+10 elements/s | 1.01 | 0.4% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.951e+09 elements/s | 4.252e+09 elements/s | 1.08 | 14.8% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.134e+10 elements/s | 1.145e+10 elements/s | 1.01 | 1.2% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.155e+10 elements/s | 1.168e+10 elements/s | 1.01 | 1.5% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 4.313e+09 elements/s | 4.703e+09 elements/s | 1.09 | 7.8% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.253e+10 elements/s | 1.263e+10 elements/s | 1.01 | 0.8% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.297e+10 elements/s | 1.321e+10 elements/s | 1.02 | 1.1% |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 9.318e+08 elements/s | 1.086e+09 elements/s | 1.17 | 13.8% |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.139e+10 elements/s | 2.227e+10 elements/s | 1.04 | 5.0% |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.669e+10 elements/s | 5.744e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.624e+08 elements/s | 9.7e+08 elements/s | 1.01 | 5.3% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.954e+10 elements/s | 2.011e+10 elements/s | 1.03 | 2.8% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.668e+10 elements/s | 5.743e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-var-gpu-f32-throughput | 256 | 2.332e+08 elements/s | 2.367e+08 elements/s | 1.02 | 136.9% |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.39e+10 elements/s | 1.4e+10 elements/s | 1.01 | 8.5% |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.817e+10 elements/s | 2.859e+10 elements/s | 1.01 | 0.5% |
| compute/storagebuffer-write-throughput | 65,536 | 3.411e+09 bytes/s | 3.469e+09 bytes/s | 1.02 | 3.0% |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.084e+09 bytes/s | 4.159e+09 bytes/s | 1.02 | 2.7% |
| compute/storagebuffer-write-throughput | 8,388,608 | 6.02e+09 bytes/s | 6.141e+09 bytes/s | 1.02 | 3.2% |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.669e+09 bytes/s | 9.012e+09 bytes/s | 1.04 | 4.3% |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.692e+09 bytes/s | 2.775e+09 bytes/s | 1.03 | 19.6% |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.735e+09 bytes/s | 4.77e+09 bytes/s | 1.01 | 27.8% |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.582e+08 bytes/s | 1.372e+09 bytes/s | 1.6 | 6.7% |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 9.584e+08 bytes/s | 1.005e+09 bytes/s | 1.05 | 30.6% |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.33e+09 bytes/s | 1.345e+09 bytes/s | 1.01 | 2.6% |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.331e+07 instances/s | 6.491e+07 instances/s | 1.03 | 3.1% |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.466e+07 instances/s | 6.608e+07 instances/s | 1.02 | 1.0% |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.454e+07 instances/s | 9.483e+07 instances/s | 1 | 2.0% |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.268e+08 cells/s | 3.765e+08 cells/s | 1.15 | 4.2% |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.149e+08 cells/s | 5.351e+08 cells/s | 1.04 | 3.5% |
| objects/latticespace-set-data-upload-throughput | 524,288 | 5.974e+08 cells/s | 6.295e+08 cells/s | 1.05 | 4.3% |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.651e+07 nodes/s | 7.915e+07 nodes/s | 1.03 | 11.6% |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.508e+07 nodes/s | 8.78e+07 nodes/s | 1.03 | 3.3% |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.108e+08 nodes/s | 1.13e+08 nodes/s | 1.02 | 3.9% |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.511e+08 points/s | 2.558e+08 points/s | 1.02 | 0.8% |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.611e+08 points/s | 2.667e+08 points/s | 1.02 | 0.9% |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.905e+08 points/s | 3.978e+08 points/s | 1.02 | 1.4% |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 6.001e+07 splats/s | 6.139e+07 splats/s | 1.02 | 5.7% |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.304e+07 splats/s | 6.441e+07 splats/s | 1.02 | 3.6% |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.549e+07 splats/s | 9.578e+07 splats/s | 1 | 2.9% |

## Operation detail

| Benchmark | Size | Operation median | Operation p95 | Submit median | Submit p95 |
|---|---:|---:|---:|---:|---:|
| compute/compute-create-pipeline-latency | 1 | 0.8075 ms | 0.916 ms | 0.085 ms | 0.1153 ms |
| compute/compute-create-pipeline-latency | 8 | 4.425 ms | 6.154 ms | 0.1825 ms | 0.3645 ms |
| compute/compute-create-pipeline-latency | 32 | 22.33 ms | 27.99 ms | 0.5625 ms | 1.23 ms |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.66 ms | 3.546 ms | 0.12 ms | 0.2 ms |
| interact/renderer-pointcloud-pick-latency | 262,144 | 2.927 ms | 4.22 ms | 0.15 ms | 0.22 ms |
| render/renderer-antialias-render-frame | 1,280 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-antialias-render-frame | 2,400 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-antialias-render-frame | 3,200 | 0.025 ms | 0.06 ms | 0.025 ms | 0.06 ms |
| render/renderer-data-material-render-frame | 262,144 | 0.01 ms | 0.02 ms | 0.01 ms | 0.015 ms |
| render/renderer-data-material-render-frame | 2,097,152 | 0.015 ms | 0.035 ms | 0.015 ms | 0.035 ms |
| render/renderer-data-material-render-frame | 8,388,608 | 0.0475 ms | 0.2812 ms | 0.045 ms | 0.275 ms |
| render/renderer-directional-shadows-render-frame | 8 | 0.025 ms | 0.035 ms | 0.025 ms | 0.035 ms |
| render/renderer-directional-shadows-render-frame | 128 | 0.1 ms | 0.12 ms | 0.1 ms | 0.12 ms |
| render/renderer-directional-shadows-render-frame | 512 | 0.31 ms | 0.36 ms | 0.31 ms | 0.355 ms |
| render/renderer-frustum-culling-render-frame | 128 | 0.025 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.15 ms | 0.18 ms | 0.15 ms | 0.18 ms |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.55 ms | 0.62 ms | 0.55 ms | 0.62 ms |
| render/renderer-glyphfield-render-frame | 16,384 | 0.015 ms | 0.035 ms | 0.015 ms | 0.035 ms |
| render/renderer-glyphfield-render-frame | 131,072 | 0.06 ms | 0.3592 ms | 0.06 ms | 0.3492 ms |
| render/renderer-glyphfield-render-frame | 524,288 | 0.1175 ms | 0.5475 ms | 0.1125 ms | 0.5312 ms |
| render/renderer-latticespace-render-frame | 32,768 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-latticespace-render-frame | 262,144 | 0.035 ms | 0.105 ms | 0.035 ms | 0.1 ms |
| render/renderer-latticespace-render-frame | 1,000,000 | 0.07 ms | 0.4033 ms | 0.07 ms | 0.39 ms |
| render/renderer-many-meshes-render-frame | 64 | 0.02 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-many-meshes-render-frame | 1,024 | 0.1 ms | 0.12 ms | 0.1 ms | 0.12 ms |
| render/renderer-many-meshes-render-frame | 4,096 | 0.365 ms | 0.405 ms | 0.36 ms | 0.405 ms |
| render/renderer-many-pointclouds-render-frame | 16 | 0.02 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-many-pointclouds-render-frame | 256 | 0.13 ms | 0.155 ms | 0.13 ms | 0.155 ms |
| render/renderer-many-pointclouds-render-frame | 1,024 | 0.485 ms | 0.6 ms | 0.485 ms | 0.6 ms |
| render/renderer-mesh-render-frame | 262,144 | 0.015 ms | 0.04 ms | 0.015 ms | 0.04 ms |
| render/renderer-mesh-render-frame | 2,097,152 | 0.02 ms | 0.055 ms | 0.02 ms | 0.055 ms |
| render/renderer-mesh-render-frame | 8,388,608 | 0.065 ms | 0.3325 ms | 0.06 ms | 0.2825 ms |
| render/renderer-mixed-materials-render-frame | 64 | 0.025 ms | 0.04 ms | 0.025 ms | 0.04 ms |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.15 ms | 0.175 ms | 0.145 ms | 0.175 ms |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.54 ms | 0.6 ms | 0.54 ms | 0.595 ms |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.04 ms | 0.09 ms | 0.04 ms | 0.09 ms |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 0.17 ms | 0.5325 ms | 0.1675 ms | 0.5225 ms |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 0.585 ms | 1.934 ms | 0.5825 ms | 1.914 ms |
| render/renderer-nodelink-render-frame | 1,024 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-nodelink-render-frame | 16,384 | 0.04 ms | 0.095 ms | 0.04 ms | 0.09 ms |
| render/renderer-nodelink-render-frame | 65,536 | 0.085 ms | 0.4632 ms | 0.08 ms | 0.45 ms |
| render/renderer-occlusion-culling-render-frame | 64 | 0.05 ms | 0.07 ms | 0.05 ms | 0.07 ms |
| render/renderer-occlusion-culling-render-frame | 512 | 0.27 ms | 0.32 ms | 0.27 ms | 0.32 ms |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.12 ms | 1.465 ms | 1.12 ms | 1.46 ms |
| render/renderer-pointcloud-render-frame | 65,536 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-pointcloud-render-frame | 262,144 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-pointcloud-render-frame | 1,048,576 | 0.035 ms | 0.115 ms | 0.035 ms | 0.11 ms |
| render/renderer-splatfield-render-frame | 65,536 | 0.015 ms | 0.035 ms | 0.01 ms | 0.03 ms |
| render/renderer-splatfield-render-frame | 262,144 | 0.025 ms | 0.06725 ms | 0.025 ms | 0.06225 ms |
| render/renderer-splatfield-render-frame | 1,048,576 | 0.04 ms | 0.1387 ms | 0.04 ms | 0.1387 ms |
| render/renderer-transmission-mesh-render-frame | 16 | 0.025 ms | 0.035 ms | 0.025 ms | 0.035 ms |
| render/renderer-transmission-mesh-render-frame | 256 | 0.135 ms | 0.165 ms | 0.13 ms | 0.165 ms |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.5 ms | 0.6 ms | 0.5 ms | 0.6 ms |
| render/renderer-transparent-mesh-render-frame | 64 | 0.04 ms | 0.05 ms | 0.04 ms | 0.05 ms |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.475 ms | 0.56 ms | 0.475 ms | 0.56 ms |
| render/renderer-transparent-mesh-render-frame | 4,096 | 1.895 ms | 2.125 ms | 1.895 ms | 2.121 ms |
| scaling/scale-service-percentile-stats-latency | 65,536 | 6.62 ms | 10.16 ms | 5.817 ms | 8.396 ms |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 7.498 ms | 10.55 ms | 6.232 ms | 8.52 ms |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 13.31 ms | 15.8 ms | 10.8 ms | 13.12 ms |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 19.35 ms | 22.74 ms | 16.77 ms | 20.12 ms |
