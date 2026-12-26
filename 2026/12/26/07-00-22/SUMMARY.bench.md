# WasmGPU benchmark report

## Environment

- Timestamp: 2026-12-26T12:00:22.941Z
- Commit: [`afdb497`](https://github.com/Zushah/WasmGPU/commit/afdb4978c8d06e977e37af384bbbe93a29bf7e27)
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
- GPU completion probe: median 0.16 ms, p95 2.65 ms, 14% over 1 ms
- Duration: 21.4 min

## Results

| Benchmark | Size | Median | Mean | p95 |
|---|---:|---:|---:|---:|
| compute/compute-create-pipeline-latency | 1 | 0.83 ms | 0.8325 | 0.9405 |
| compute/compute-create-pipeline-latency | 8 | 4.382 ms | 4.825 | 7.35 |
| compute/compute-create-pipeline-latency | 32 | 23.28 ms | 23.7 | 28.29 |
| compute/compute-dispatch-batch-throughput | 16 | 2.995e+05 dispatches/s | 3.039e+05 | 3.233e+05 |
| compute/compute-dispatch-batch-throughput | 256 | 1.089e+06 dispatches/s | 1.086e+06 | 1.105e+06 |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.127e+06 dispatches/s | 1.127e+06 | 1.147e+06 |
| compute/cpundarray-index-get-set-throughput | 65,536 | 3.251e+07 operations/s | 3.249e+07 | 3.276e+07 |
| compute/cpundarray-index-get-set-throughput | 262,144 | 3.199e+07 operations/s | 3.201e+07 | 3.22e+07 |
| compute/cpundarray-index-get-set-throughput | 1,048,576 | 3.188e+07 operations/s | 3.174e+07 | 3.213e+07 |
| compute/cpundarray-upload-to-gpu-throughput | 4,194,304 | 2.505e+09 bytes/s | 2.492e+09 | 2.565e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 16,777,216 | 2.571e+09 bytes/s | 2.573e+09 | 2.612e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 33,554,432 | 2.608e+09 bytes/s | 2.717e+09 | 2.949e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 16,777,216 | 5.011e+09 bytes/s | 5.045e+09 | 5.237e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 25,165,824 | 5.222e+09 bytes/s | 4.999e+09 | 5.39e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 33,554,432 | 5.226e+09 bytes/s | 5.242e+09 | 5.37e+09 |
| compute/kernels-add-f32-throughput | 65,536 | 17.15 GB/s | 17.08 | 17.91 |
| compute/kernels-add-f32-throughput | 1,048,576 | 274.1 GB/s | 268.7 | 285.4 |
| compute/kernels-add-f32-throughput | 8,388,608 | 243.3 GB/s | 243.4 | 244.9 |
| compute/kernels-add-f32-throughput | 16,777,216 | 246 GB/s | 245.7 | 247.7 |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.193e+09 elements/s | 1.169e+09 | 1.244e+09 |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.899e+10 elements/s | 1.898e+10 | 2.007e+10 |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.239e+10 elements/s | 5.243e+10 | 5.263e+10 |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.347e+10 elements/s | 5.344e+10 | 5.373e+10 |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.164e+09 elements/s | 1.176e+09 | 1.266e+09 |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.885e+10 elements/s | 1.839e+10 | 1.96e+10 |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.232e+10 elements/s | 5.129e+10 | 5.252e+10 |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.366e+10 elements/s | 5.364e+10 | 5.383e+10 |
| compute/kernels-axpy-f32-throughput | 65,536 | 16.05 GB/s | 16.06 | 16.57 |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 242.2 GB/s | 240.9 | 254.8 |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 243.5 GB/s | 243.5 | 244.9 |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 245.2 GB/s | 245 | 247 |
| compute/kernels-compact-f32-throughput | 8,388,608 | 8.009e+09 elements/s | 7.98e+09 | 8.11e+09 |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.105e+09 elements/s | 8.105e+09 | 8.206e+09 |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.107e+09 elements/s | 7.126e+09 | 7.257e+09 |
| compute/kernels-compact-u32-throughput | 8,388,608 | 8.008e+09 elements/s | 7.988e+09 | 8.139e+09 |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.125e+09 elements/s | 8.102e+09 | 8.178e+09 |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.068e+09 elements/s | 7.068e+09 | 7.13e+09 |
| compute/kernels-dot-f32-throughput | 65,536 | 1.182e+09 elements/s | 1.137e+09 | 1.241e+09 |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.906e+10 elements/s | 1.895e+10 | 1.971e+10 |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.821e+10 elements/s | 2.823e+10 | 2.848e+10 |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.903e+10 elements/s | 2.903e+10 | 2.929e+10 |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.379e+09 elements/s | 1.372e+09 | 1.423e+09 |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.168e+10 elements/s | 2.099e+10 | 2.382e+10 |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.597e+10 elements/s | 5.595e+10 | 5.635e+10 |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 5.99e+10 elements/s | 5.984e+10 | 6.032e+10 |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.481 GFLOP/s | 5.483 | 5.527 |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 10.92 GFLOP/s | 10.91 | 10.97 |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.68 GFLOP/s | 21.64 | 21.77 |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.28 GFLOP/s | 43.18 | 43.5 |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.27 GFLOP/s | 86.11 | 86.97 |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 140.5 GFLOP/s | 140.9 | 142.8 |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 259.8 GFLOP/s | 259.8 | 262 |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 379.2 GFLOP/s | 379.9 | 388.2 |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 3.952 GFLOP/s | 3.862 | 4.124 |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.56 GFLOP/s | 13.54 | 13.62 |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.68 GFLOP/s | 21.62 | 21.79 |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.55 GFLOP/s | 20.58 | 20.77 |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.45 GFLOP/s | 70.47 | 70.96 |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 133 GFLOP/s | 133.1 | 135.1 |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 258.5 GFLOP/s | 258.8 | 263.9 |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 359.2 GFLOP/s | 361.5 | 392.5 |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.694 GFLOP/s | 1.697 | 1.719 |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.363 GFLOP/s | 3.365 | 3.405 |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.718 GFLOP/s | 6.725 | 6.775 |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.41 GFLOP/s | 13.4 | 13.56 |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 26.76 GFLOP/s | 26.81 | 27.04 |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.37 GFLOP/s | 44.37 | 45.2 |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 73.29 GFLOP/s | 73.15 | 73.66 |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.5 GFLOP/s | 122.4 | 123.2 |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 1.026 GFLOP/s | 0.9985 | 1.088 |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.632 GFLOP/s | 3.621 | 3.652 |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.741 GFLOP/s | 6.744 | 6.818 |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.513 GFLOP/s | 7.487 | 7.566 |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.79 GFLOP/s | 19.67 | 19.91 |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.23 GFLOP/s | 36.86 | 37.52 |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.2 GFLOP/s | 70.14 | 71.95 |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 103.8 GFLOP/s | 103.7 | 107.9 |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7872 GFLOP/s | 0.7875 | 0.7899 |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.57 GFLOP/s | 1.571 | 1.577 |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.123 GFLOP/s | 3.123 | 3.135 |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.245 GFLOP/s | 6.24 | 6.266 |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.5 GFLOP/s | 12.5 | 12.55 |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.56 GFLOP/s | 24.56 | 24.66 |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.44 GFLOP/s | 43.49 | 43.62 |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.24 GFLOP/s | 69.18 | 69.77 |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6324 GFLOP/s | 0.6219 | 0.6591 |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.538 GFLOP/s | 1.537 | 1.549 |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.123 GFLOP/s | 3.123 | 3.137 |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.584 GFLOP/s | 5.586 | 5.611 |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.619 GFLOP/s | 8.616 | 8.704 |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3865 GFLOP/s | 0.3861 | 0.3902 |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2763 GFLOP/s | 0.2767 | 0.2795 |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2498 GFLOP/s | 0.2498 | 0.2515 |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4949 GFLOP/s | 0.4957 | 0.4999 |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.984 GFLOP/s | 0.9851 | 0.9887 |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.972 GFLOP/s | 1.973 | 1.983 |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.94 GFLOP/s | 3.944 | 3.976 |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.816 GFLOP/s | 7.816 | 7.842 |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.19 GFLOP/s | 15.2 | 15.25 |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.44 GFLOP/s | 27.44 | 27.57 |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.1676 GFLOP/s | 0.1633 | 0.1747 |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.4736 GFLOP/s | 0.4718 | 0.4747 |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9842 GFLOP/s | 0.9842 | 0.9861 |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.821 GFLOP/s | 1.818 | 1.829 |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.929 GFLOP/s | 2.934 | 2.949 |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.119 GFLOP/s | 0.1195 | 0.1224 |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1193 GFLOP/s | 0.1198 | 0.1223 |
| compute/kernels-matmul-c64-throughput | 128 | 339.2 GFLOP/s | 338.4 | 351.4 |
| compute/kernels-matmul-c64-throughput | 256 | 2246 GFLOP/s | 2217 | 2292 |
| compute/kernels-matmul-c64-throughput | 512 | 2946 GFLOP/s | 2949 | 3019 |
| compute/kernels-matmul-c64-throughput | 1,024 | 3047 GFLOP/s | 3016 | 3130 |
| compute/kernels-matmul-c64-throughput | 2,048 | 2946 GFLOP/s | 2948 | 3026 |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 441.3 GFLOP/s | 441.9 | 475.9 |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1060 GFLOP/s | 1060 | 1070 |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1177 GFLOP/s | 1177 | 1195 |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1193 GFLOP/s | 1192 | 1233 |
| compute/kernels-matmul-f32-throughput | 128 | 83.31 GFLOP/s | 82.61 | 85.33 |
| compute/kernels-matmul-f32-throughput | 256 | 681.1 GFLOP/s | 675.1 | 710.7 |
| compute/kernels-matmul-f32-throughput | 512 | 1158 GFLOP/s | 1158 | 1165 |
| compute/kernels-matmul-f32-throughput | 1,024 | 1234 GFLOP/s | 1234 | 1256 |
| compute/kernels-matmul-f32-throughput | 2,048 | 1218 GFLOP/s | 1220 | 1240 |
| compute/kernels-matmul-f32-throughput | 4,096 | 1175 GFLOP/s | 1172 | 1187 |
| compute/kernels-matmul-u32-throughput | 128 | 80.88 Gops/s | 79.16 | 86.85 |
| compute/kernels-matmul-u32-throughput | 256 | 663.8 Gops/s | 641.7 | 693.6 |
| compute/kernels-matmul-u32-throughput | 512 | 1173 Gops/s | 1173 | 1180 |
| compute/kernels-matmul-u32-throughput | 1,024 | 1254 Gops/s | 1247 | 1272 |
| compute/kernels-matmul-u32-throughput | 2,048 | 1259 Gops/s | 1261 | 1285 |
| compute/kernels-matmul-u32-throughput | 4,096 | 1201 Gops/s | 1198 | 1217 |
| compute/kernels-min-f32-throughput | 65,536 | 1.164e+09 elements/s | 1.152e+09 | 1.237e+09 |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.886e+10 elements/s | 1.859e+10 | 1.991e+10 |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.24e+10 elements/s | 5.237e+10 | 5.25e+10 |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.36e+10 elements/s | 5.361e+10 | 5.387e+10 |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.316e+09 elements/s | 1.31e+09 | 1.337e+09 |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 2.092e+10 elements/s | 2.091e+10 | 2.13e+10 |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.021e+10 elements/s | 1.022e+10 | 1.031e+10 |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.299e+09 elements/s | 1.298e+09 | 1.347e+09 |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.02e+10 elements/s | 2.028e+10 | 2.261e+10 |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.518e+10 elements/s | 5.524e+10 | 5.573e+10 |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.938e+10 elements/s | 5.927e+10 | 5.96e+10 |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.334e+09 elements/s | 1.335e+09 | 1.392e+09 |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.081e+10 elements/s | 2.026e+10 | 2.237e+10 |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.974e+10 elements/s | 2.968e+10 | 2.986e+10 |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.033e+10 elements/s | 3.026e+10 | 3.047e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.163e+09 elements/s | 1.146e+09 | 1.203e+09 |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.882e+10 elements/s | 1.877e+10 | 1.988e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.511e+10 elements/s | 1.511e+10 | 1.52e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.523e+10 elements/s | 1.523e+10 | 1.533e+10 |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 1.153e+08 elements/s | 1.149e+08 | 1.201e+08 |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 4.551e+08 elements/s | 4.54e+08 | 4.598e+08 |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 5.872e+08 elements/s | 5.891e+08 | 6.072e+08 |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 4.623e+08 elements/s | 4.627e+08 | 4.988e+08 |
| compute/kernels-sort-u32-throughput | 16,384 | 1.194e+08 keys/s | 1.195e+08 | 1.264e+08 |
| compute/kernels-sort-u32-throughput | 262,144 | 6.4e+08 keys/s | 6.405e+08 | 6.47e+08 |
| compute/kernels-sort-u32-throughput | 2,097,152 | 9.194e+08 keys/s | 9.172e+08 | 9.283e+08 |
| compute/kernels-sort-u32-throughput | 16,777,216 | 8.101e+08 keys/s | 8.035e+08 | 8.233e+08 |
| compute/kernels-sum-f32-throughput | 65,536 | 9.493e+08 elements/s | 7.854e+08 | 1.147e+09 |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.86e+10 elements/s | 1.843e+10 | 1.913e+10 |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.71e+10 elements/s | 4.716e+10 | 4.741e+10 |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.85e+10 elements/s | 4.842e+10 | 4.861e+10 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 1,048,576 | 9.23e+09 elements/s | 9.213e+09 | 9.37e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 8,388,608 | 4.874e+09 elements/s | 4.867e+09 | 4.964e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 16,777,216 | 4.551e+09 elements/s | 4.551e+09 | 4.623e+09 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.389e+10 elements/s | 1.405e+10 | 2.065e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.824e+10 elements/s | 3.827e+10 | 3.883e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.975e+10 elements/s | 3.978e+10 | 4.007e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 256 | 1.116e+10 elements/s | 1.124e+10 | 1.185e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 1,024 | 1.026e+10 elements/s | 1.026e+10 | 1.036e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 2,048 | 9.907e+09 elements/s | 9.851e+09 | 1.007e+10 |
| compute/ndarray-contiguous-cpu-f32-throughput | 256 | 3.3e+09 elements/s | 3.286e+09 | 3.329e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 1,024 | 2.59e+09 elements/s | 2.622e+09 | 2.715e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 2,048 | 1.806e+09 elements/s | 1.795e+09 | 1.823e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.258e+09 elements/s | 1.139e+09 | 1.334e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.804e+10 elements/s | 1.726e+10 | 1.813e+10 |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.466e+10 elements/s | 1.469e+10 | 1.482e+10 |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.548e+09 elements/s | 4.515e+09 | 4.831e+09 |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.584e+10 elements/s | 3.501e+10 | 3.799e+10 |
| compute/ndarray-max-gpu-u16-throughput | 256 | 8.96e+10 elements/s | 8.96e+10 | 8.972e+10 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 256 | 1.884e+08 elements/s | 1.881e+08 | 1.901e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 1,024 | 1.92e+08 elements/s | 1.916e+08 | 1.931e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 4,096 | 2.21e+08 elements/s | 2.201e+08 | 2.227e+08 |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.26e+09 elements/s | 1.186e+09 | 1.329e+09 |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.156e+10 elements/s | 1.157e+10 | 1.21e+10 |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.802e+10 elements/s | 2.805e+10 | 2.839e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.818e+08 elements/s | 9.774e+08 | 1.025e+09 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.445e+10 elements/s | 1.434e+10 | 1.472e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.792e+10 elements/s | 1.794e+10 | 1.819e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 2.492e+09 elements/s | 2.523e+09 | 3.387e+09 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.911e+10 elements/s | 1.899e+10 | 1.921e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.237e+10 elements/s | 2.237e+10 | 2.252e+10 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.629e+08 elements/s | 4.631e+08 | 4.648e+08 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 8.022e+09 elements/s | 8.019e+09 | 8.076e+09 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.116e+10 elements/s | 1.114e+10 | 1.123e+10 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 64 | 6.073e+07 elements/s | 6.059e+07 | 6.126e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 128 | 6.28e+07 elements/s | 6.254e+07 | 6.322e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 256 | 6.373e+07 elements/s | 6.355e+07 | 6.414e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 128 | 9.095e+07 elements/s | 9.092e+07 | 9.166e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 256 | 9.382e+07 elements/s | 9.354e+07 | 9.413e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 512 | 9.492e+07 elements/s | 9.462e+07 | 9.538e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 16 | 5.541e+07 elements/s | 5.545e+07 | 5.6e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 32 | 5.651e+07 elements/s | 5.642e+07 | 5.665e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 64 | 5.631e+07 elements/s | 5.627e+07 | 5.68e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 16 | 8.596e+07 elements/s | 8.587e+07 | 8.64e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 32 | 8.996e+07 elements/s | 8.981e+07 | 9.056e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 64 | 9.069e+07 elements/s | 9.054e+07 | 9.11e+07 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 1.978e+09 elements/s | 1.867e+09 | 2.176e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.81e+09 elements/s | 4.782e+09 | 4.951e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.041e+10 elements/s | 1.034e+10 | 1.055e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 3.362e+09 elements/s | 2.798e+09 | 3.949e+09 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.051e+10 elements/s | 1.043e+10 | 1.092e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.605e+10 elements/s | 1.604e+10 | 1.615e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.831e+09 elements/s | 3.521e+09 | 4.282e+09 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.131e+10 elements/s | 1.13e+10 | 1.144e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.132e+10 elements/s | 1.134e+10 | 1.157e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 3.43e+09 elements/s | 3.437e+09 | 4.482e+09 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.256e+10 elements/s | 1.26e+10 | 1.274e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.303e+10 elements/s | 1.302e+10 | 1.323e+10 |
| compute/ndarray-sum-cpu-f32-throughput | 256 | 1.198e+09 elements/s | 1.204e+09 | 1.225e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 1,024 | 1.17e+09 elements/s | 1.168e+09 | 1.185e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 4,096 | 1.593e+09 elements/s | 1.592e+09 | 1.62e+09 |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 6.806e+08 elements/s | 5.762e+08 | 1.012e+09 |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.095e+10 elements/s | 2.084e+10 | 2.209e+10 |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.673e+10 elements/s | 5.652e+10 | 5.691e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.698e+08 elements/s | 9.474e+08 | 9.791e+08 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.963e+10 elements/s | 1.95e+10 | 1.975e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.667e+10 elements/s | 5.669e+10 | 5.687e+10 |
| compute/ndarray-var-cpu-f32-throughput | 256 | 6.015e+08 elements/s | 6.023e+08 | 6.089e+08 |
| compute/ndarray-var-cpu-f32-throughput | 1,024 | 5.812e+08 elements/s | 5.798e+08 | 5.85e+08 |
| compute/ndarray-var-cpu-f32-throughput | 4,096 | 7.824e+08 elements/s | 7.734e+08 | 7.874e+08 |
| compute/ndarray-var-gpu-f32-throughput | 256 | 3.25e+08 elements/s | 3.617e+08 | 5.626e+08 |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.422e+10 elements/s | 1.411e+10 | 1.462e+10 |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.798e+10 elements/s | 2.795e+10 | 2.816e+10 |
| compute/readbackring-read-throughput | 262,144 | 1.553e+08 bytes/s | 1.632e+08 | 2.291e+08 |
| compute/readbackring-read-throughput | 1,048,576 | 3.23e+08 bytes/s | 3.226e+08 | 3.713e+08 |
| compute/readbackring-read-throughput | 8,388,608 | 1.592e+09 bytes/s | 1.687e+09 | 1.963e+09 |
| compute/storagebuffer-write-throughput | 65,536 | 3.265e+09 bytes/s | 3.265e+09 | 3.401e+09 |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.079e+09 bytes/s | 4.089e+09 | 4.179e+09 |
| compute/storagebuffer-write-throughput | 8,388,608 | 5.99e+09 bytes/s | 6e+09 | 6.151e+09 |
| gltf/accessors-read-interleaved-vec3-throughput | 262,144 | 1.309e+08 elements/s | 1.312e+08 | 1.338e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 1,048,576 | 1.258e+08 elements/s | 1.249e+08 | 1.293e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 4,194,304 | 1.235e+08 elements/s | 1.214e+08 | 1.294e+08 |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.279 ms | 2.286 | 2.91 |
| interact/renderer-pointcloud-pick-latency | 262,144 | 3.067 ms | 3.191 | 3.79 |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.665e+09 bytes/s | 8.592e+09 | 8.784e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.677e+09 bytes/s | 2.854e+09 | 3.262e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.73e+09 bytes/s | 4.506e+09 | 4.868e+09 |
| interop/python-from-cpundarray-throughput | 1,048,576 | 3.737e+10 bytes/s | 3.722e+10 | 3.78e+10 |
| interop/python-from-cpundarray-throughput | 4,194,304 | 3.25e+10 bytes/s | 3.199e+10 | 3.293e+10 |
| interop/python-from-cpundarray-throughput | 16,777,216 | 1.979e+10 bytes/s | 1.958e+10 | 2.002e+10 |
| interop/python-from-gpundarray-throughput | 16,777,216 | 5.162e+09 bytes/s | 5.137e+09 | 5.296e+09 |
| interop/python-from-gpundarray-throughput | 25,165,824 | 5.157e+09 bytes/s | 5.192e+09 | 5.427e+09 |
| interop/python-from-gpundarray-throughput | 33,554,432 | 5.24e+09 bytes/s | 5.242e+09 | 5.395e+09 |
| interop/python-to-cpundarray-fortran-throughput | 1,048,576 | 3.731e+10 bytes/s | 3.731e+10 | 3.839e+10 |
| interop/python-to-cpundarray-fortran-throughput | 4,194,304 | 3.142e+10 bytes/s | 3.078e+10 | 3.249e+10 |
| interop/python-to-cpundarray-fortran-throughput | 16,777,216 | 1.982e+10 bytes/s | 1.978e+10 | 1.998e+10 |
| interop/python-to-cpundarray-throughput | 1,048,576 | 3.757e+10 bytes/s | 3.768e+10 | 3.821e+10 |
| interop/python-to-cpundarray-throughput | 4,194,304 | 3.105e+10 bytes/s | 3.117e+10 | 3.254e+10 |
| interop/python-to-cpundarray-throughput | 16,777,216 | 1.983e+10 bytes/s | 1.976e+10 | 2.01e+10 |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.393e+08 bytes/s | 7.714e+08 | 8.833e+08 |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 1.004e+09 bytes/s | 1.034e+09 | 1.274e+09 |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.312e+09 bytes/s | 1.286e+09 | 1.334e+09 |
| interop/python-to-gpundarray-throughput | 1,048,576 | 3.866e+09 bytes/s | 4.977e+09 | 8.867e+09 |
| interop/python-to-gpundarray-throughput | 4,194,304 | 6.202e+09 bytes/s | 6.697e+09 | 9.247e+09 |
| interop/python-to-gpundarray-throughput | 16,777,216 | 9.765e+09 bytes/s | 8.462e+09 | 9.871e+09 |
| interop/webassembly-view-copy-throughput | 1,048,576 | 37.99 GB/s | 38.02 | 39.72 |
| interop/webassembly-view-copy-throughput | 4,194,304 | 31.88 GB/s | 32.1 | 33.19 |
| interop/webassembly-view-copy-throughput | 16,777,216 | 20.12 GB/s | 20.01 | 20.22 |
| math/mat4-mul-throughput | 10,000 | 2.393e+06 operations/s | 2.388e+06 | 2.414e+06 |
| math/mat4-mul-throughput | 100,000 | 2.391e+06 operations/s | 2.39e+06 | 2.414e+06 |
| math/mat4-mul-throughput | 500,000 | 2.39e+06 operations/s | 2.385e+06 | 2.411e+06 |
| math/mat4d-mul-throughput | 250,000 | 1.328e+08 operations/s | 1.316e+08 | 1.334e+08 |
| math/mat4d-mul-throughput | 1,000,000 | 1.317e+08 operations/s | 1.259e+08 | 1.336e+08 |
| math/mat4d-mul-throughput | 4,000,000 | 1.31e+08 operations/s | 1.08e+08 | 1.332e+08 |
| math/mat4f-mul-throughput | 250,000 | 1.852e+08 operations/s | 1.847e+08 | 1.864e+08 |
| math/mat4f-mul-throughput | 1,000,000 | 1.855e+08 operations/s | 1.851e+08 | 1.866e+08 |
| math/mat4f-mul-throughput | 4,000,000 | 1.86e+08 operations/s | 1.853e+08 | 1.866e+08 |
| math/transform-set-position-update-all-throughput | 8,192 | 3.883e+07 transforms/s | 3.89e+07 | 4.008e+07 |
| math/transform-set-position-update-all-throughput | 32,768 | 3.954e+07 transforms/s | 3.96e+07 | 4.02e+07 |
| math/transform-set-position-update-all-throughput | 65,536 | 3.496e+07 transforms/s | 3.506e+07 | 3.609e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.387e+07 instances/s | 6.285e+07 | 6.473e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.451e+07 instances/s | 6.45e+07 | 6.566e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.453e+07 instances/s | 9.396e+07 | 9.596e+07 |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.269e+08 cells/s | 3.254e+08 | 3.674e+08 |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.186e+08 cells/s | 4.776e+08 | 5.534e+08 |
| objects/latticespace-set-data-upload-throughput | 524,288 | 5.916e+08 cells/s | 5.543e+08 | 6.39e+08 |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.564e+07 nodes/s | 7.369e+07 | 7.92e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.515e+07 nodes/s | 8.49e+07 | 8.861e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.076e+08 nodes/s | 1.064e+08 | 1.145e+08 |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.497e+08 points/s | 2.487e+08 | 2.517e+08 |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.594e+08 points/s | 2.579e+08 | 2.635e+08 |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.81e+08 points/s | 3.81e+08 | 3.883e+08 |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 5.997e+07 splats/s | 5.979e+07 | 6.161e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.406e+07 splats/s | 6.231e+07 | 6.488e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.432e+07 splats/s | 9.46e+07 | 9.635e+07 |
| render/renderer-antialias-render-frame | 1,280 | 0.1043 ms/frame | 0.1146 | 0.1392 |
| render/renderer-antialias-render-frame | 2,400 | 0.3577 ms/frame | 0.3585 | 0.3619 |
| render/renderer-antialias-render-frame | 3,200 | 0.6569 ms/frame | 0.6568 | 0.6591 |
| render/renderer-data-material-render-frame | 262,144 | 0.1093 ms/frame | 0.11 | 0.1139 |
| render/renderer-data-material-render-frame | 2,097,152 | 0.5731 ms/frame | 0.5729 | 0.5776 |
| render/renderer-data-material-render-frame | 8,388,608 | 2.322 ms/frame | 2.34 | 2.447 |
| render/renderer-directional-shadows-render-frame | 8 | 0.09815 ms/frame | 0.1006 | 0.1127 |
| render/renderer-directional-shadows-render-frame | 128 | 0.1112 ms/frame | 0.1107 | 0.115 |
| render/renderer-directional-shadows-render-frame | 512 | 0.3241 ms/frame | 0.3249 | 0.3339 |
| render/renderer-frustum-culling-render-frame | 128 | 0.06774 ms/frame | 0.0698 | 0.08775 |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.1654 ms/frame | 0.1652 | 0.172 |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.5836 ms/frame | 0.5925 | 0.6443 |
| render/renderer-glyphfield-render-frame | 16,384 | 0.4185 ms/frame | 0.4097 | 0.426 |
| render/renderer-glyphfield-render-frame | 131,072 | 2.955 ms/frame | 3.052 | 3.275 |
| render/renderer-glyphfield-render-frame | 524,288 | 11.67 ms/frame | 11.63 | 11.78 |
| render/renderer-latticespace-render-frame | 32,768 | 0.2524 ms/frame | 0.2538 | 0.2662 |
| render/renderer-latticespace-render-frame | 262,144 | 1.296 ms/frame | 1.299 | 1.334 |
| render/renderer-latticespace-render-frame | 1,000,000 | 4.582 ms/frame | 4.573 | 4.688 |
| render/renderer-many-meshes-render-frame | 64 | 0.06826 ms/frame | 0.07018 | 0.08339 |
| render/renderer-many-meshes-render-frame | 1,024 | 0.1108 ms/frame | 0.1109 | 0.1157 |
| render/renderer-many-meshes-render-frame | 4,096 | 0.372 ms/frame | 0.3739 | 0.3843 |
| render/renderer-many-pointclouds-render-frame | 16 | 0.08458 ms/frame | 0.08485 | 0.09209 |
| render/renderer-many-pointclouds-render-frame | 256 | 0.3948 ms/frame | 0.3956 | 0.4146 |
| render/renderer-many-pointclouds-render-frame | 1,024 | 1.369 ms/frame | 1.359 | 1.392 |
| render/renderer-mesh-render-frame | 262,144 | 0.1185 ms/frame | 0.1702 | 0.4176 |
| render/renderer-mesh-render-frame | 2,097,152 | 0.5734 ms/frame | 0.574 | 0.5875 |
| render/renderer-mesh-render-frame | 8,388,608 | 2.322 ms/frame | 2.329 | 2.402 |
| render/renderer-mixed-materials-render-frame | 64 | 0.07827 ms/frame | 0.07783 | 0.08177 |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.1543 ms/frame | 0.1559 | 0.162 |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.5602 ms/frame | 0.5648 | 0.5999 |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.5036 ms/frame | 0.5036 | 0.5077 |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 1.912 ms/frame | 1.919 | 1.965 |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 8.955 ms/frame | 8.962 | 9.17 |
| render/renderer-nodelink-render-frame | 1,024 | 0.105 ms/frame | 0.1188 | 0.1631 |
| render/renderer-nodelink-render-frame | 16,384 | 1.254 ms/frame | 1.254 | 1.264 |
| render/renderer-nodelink-render-frame | 65,536 | 4.876 ms/frame | 4.878 | 4.928 |
| render/renderer-occlusion-culling-render-frame | 64 | 0.0714 ms/frame | 0.072 | 0.07599 |
| render/renderer-occlusion-culling-render-frame | 512 | 0.2836 ms/frame | 0.2846 | 0.2926 |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.116 ms/frame | 1.116 | 1.135 |
| render/renderer-pointcloud-render-frame | 65,536 | 0.1047 ms/frame | 0.1054 | 0.1093 |
| render/renderer-pointcloud-render-frame | 262,144 | 0.3556 ms/frame | 0.3556 | 0.3567 |
| render/renderer-pointcloud-render-frame | 1,048,576 | 1.375 ms/frame | 1.374 | 1.381 |
| render/renderer-splatfield-render-frame | 65,536 | 0.2346 ms/frame | 0.235 | 0.2405 |
| render/renderer-splatfield-render-frame | 262,144 | 1 ms/frame | 1.001 | 1.021 |
| render/renderer-splatfield-render-frame | 1,048,576 | 1.674 ms/frame | 1.672 | 1.703 |
| render/renderer-transmission-mesh-render-frame | 16 | 0.1048 ms/frame | 0.1054 | 0.1113 |
| render/renderer-transmission-mesh-render-frame | 256 | 0.2361 ms/frame | 0.2395 | 0.2639 |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.6108 ms/frame | 0.6042 | 0.6581 |
| render/renderer-transparent-mesh-render-frame | 64 | 0.1006 ms/frame | 0.09975 | 0.1036 |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.5467 ms/frame | 0.5509 | 0.598 |
| render/renderer-transparent-mesh-render-frame | 4,096 | 2.098 ms/frame | 2.102 | 2.18 |
| scaling/scale-service-percentile-stats-latency | 65,536 | 5.794 ms | 6.115 | 7.917 |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 7.587 ms | 7.526 | 8.891 |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 14.49 ms | 14.73 | 16.62 |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 20.13 ms | 20.45 | 23.09 |

## Measurement quality

Cases are listed when the interquartile range exceeds 10% of the median, the spread of round medians exceeds 10%, the drift within a round exceeds 10%, or more than 10% of the samples are outliers.

- compute/compute-create-pipeline-latency (8): IQR 15.9%, round spread 10.7%, drift 16.1%, 5 outliers
- compute/compute-create-pipeline-latency (32): IQR 14.6%, round spread 5.3%, drift 9.0%, 0 outliers
- compute/compute-dispatch-batch-throughput (16): IQR 4.9%, round spread 3.0%, drift 6.4%, 5 outliers
- compute/compute-dispatch-batch-throughput (2,048): IQR 0.9%, round spread 0.9%, drift 0.5%, 2 outliers
- compute/cpundarray-index-get-set-throughput (1,048,576): IQR 1.1%, round spread 2.0%, drift 2.0%, 2 outliers
- compute/cpundarray-upload-to-gpu-throughput (33,554,432): IQR 12.8%, round spread 13.1%, drift 5.3%, 6 outliers
- compute/gpundarray-readback-to-cpu-throughput (25,165,824): IQR 4.4%, round spread 3.7%, drift 22.9%, 2 outliers
- compute/kernels-argmax-f32-throughput (65,536): IQR 8.3%, round spread 5.6%, drift 18.8%, 1 outlier
- compute/kernels-argmin-f32-throughput (1,048,576): IQR 3.5%, round spread 2.2%, drift 3.1%, 3 outliers
- compute/kernels-argmin-f32-throughput (8,388,608): IQR 1.5%, round spread 5.8%, drift 9.7%, 4 outliers
- compute/kernels-compact-u32-throughput (8,388,608): IQR 1.4%, round spread 1.0%, drift 1.6%, 5 outliers
- compute/kernels-dot-f32-throughput (65,536): IQR 4.8%, round spread 5.5%, drift 2.7%, 3 outliers
- compute/kernels-histogram-u32-throughput (1,048,576): IQR 6.1%, round spread 2.6%, drift 3.7%, 3 outliers
- compute/kernels-histogram-u32-throughput (8,388,608): IQR 0.3%, round spread 0.7%, drift 0.6%, 3 outliers
- compute/kernels-lu-factor-c64-n-throughput (32): IQR 4.5%, round spread 1.6%, drift 6.3%, 3 outliers
- compute/kernels-lu-factor-c64-n-throughput (64): IQR 0.4%, round spread 0.5%, drift 1.3%, 2 outliers
- compute/kernels-lu-factor-c64-n-throughput (512): IQR 0.7%, round spread 0.5%, drift 1.0%, 2 outliers
- compute/kernels-lu-factor-c64-n-throughput (1,024): IQR 2.7%, round spread 2.5%, drift 0.9%, 2 outliers
- compute/kernels-lu-factor-f32-n-throughput (160): IQR 2.0%, round spread 2.3%, drift 0.5%, 6 outliers
- compute/kernels-lu-factor-f32-n-throughput (256): IQR 3.7%, round spread 3.6%, drift 0.3%, 4 outliers
- compute/kernels-lu-solve-c64-batch-throughput (4): IQR 0.3%, round spread 0.4%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-c64-batch-throughput (8): IQR 0.3%, round spread 0.4%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-f32-batch-throughput (2): IQR 0.3%, round spread 0.3%, drift 0.7%, 3 outliers
- compute/kernels-lu-solve-f32-batch-throughput (4): IQR 0.4%, round spread 0.4%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (32): IQR 2.8%, round spread 3.8%, drift 23.6%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (64): IQR 0.2%, round spread 0.2%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (128): IQR 0.1%, round spread 0.0%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (1,024): IQR 2.0%, round spread 2.5%, drift 0.5%, 4 outliers
- compute/kernels-matmul-encoded-f32-throughput (128): IQR 7.4%, round spread 12.8%, drift 6.8%, 0 outliers
- compute/kernels-matmul-u32-throughput (128): IQR 10.2%, round spread 10.3%, drift 6.3%, 0 outliers
- compute/kernels-matmul-u32-throughput (256): IQR 3.0%, round spread 2.0%, drift 10.5%, 4 outliers
- compute/kernels-matmul-u32-throughput (1,024): IQR 0.9%, round spread 1.7%, drift 0.4%, 3 outliers
- compute/kernels-min-f32-throughput (65,536): IQR 2.7%, round spread 1.7%, drift 7.2%, 3 outliers
- compute/kernels-min-f32-throughput (8,388,608): IQR 0.1%, round spread 0.1%, drift 0.1%, 2 outliers
- compute/kernels-scale-histogram-f32-throughput (1,048,576): IQR 6.0%, round spread 4.2%, drift 6.3%, 2 outliers
- compute/kernels-scale-histogram-f32-throughput (8,388,608): IQR 0.2%, round spread 0.1%, drift 0.1%, 3 outliers
- compute/kernels-scale-remap-f32-throughput (1,048,576): IQR 9.9%, round spread 20.9%, drift 6.2%, 1 outlier
- compute/kernels-sum-f32-throughput (65,536): IQR 74.6%, round spread 21.0%, drift 71.7%, 3 outliers
- compute/ndarray-cast-gpu-u8-f32-throughput (1,048,576): IQR 22.1%, round spread 19.3%, drift 41.2%, 0 outliers
- compute/ndarray-contiguous-cpu-f32-throughput (256): IQR 1.3%, round spread 0.7%, drift 2.1%, 2 outliers
- compute/ndarray-contiguous-cpu-f32-throughput (2,048): IQR 1.8%, round spread 3.2%, drift 0.4%, 2 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (256): IQR 28.2%, round spread 8.2%, drift 35.9%, 0 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (1,024): IQR 7.2%, round spread 4.4%, drift 8.2%, 6 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (2,048): IQR 0.6%, round spread 0.4%, drift 1.3%, 4 outliers
- compute/ndarray-max-gpu-u16-throughput (128): IQR 4.0%, round spread 10.6%, drift 14.5%, 3 outliers
- compute/ndarray-normalize-gpu-f32-throughput (256): IQR 16.5%, round spread 15.3%, drift 18.2%, 2 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (64): IQR 65.7%, round spread 66.2%, drift 42.1%, 0 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (128): IQR 0.1%, round spread 0.2%, drift 1.9%, 6 outliers
- compute/ndarray-resize-cpu-linear-f32-throughput (256): IQR 0.9%, round spread 0.8%, drift 1.4%, 3 outliers
- compute/ndarray-resize-gpu-cubic-antialias-f32-throughput (128): IQR 11.8%, round spread 11.6%, drift 39.9%, 3 outliers
- compute/ndarray-resize-gpu-linear-f32-throughput (256): IQR 61.4%, round spread 61.2%, drift 15.8%, 0 outliers
- compute/ndarray-resize-gpu-tricubic-f32-throughput (32): IQR 13.4%, round spread 4.5%, drift 52.4%, 3 outliers
- compute/ndarray-resize-gpu-trilinear-f32-throughput (32): IQR 49.6%, round spread 30.6%, drift 69.6%, 0 outliers
- compute/ndarray-sum-cpu-f32-throughput (256): IQR 1.6%, round spread 1.2%, drift 1.9%, 2 outliers
- compute/ndarray-sum-gpu-f32-throughput (256): IQR 104.8%, round spread 103.6%, drift 215.8%, 0 outliers
- compute/ndarray-sum-gpu-f32-throughput (1,024): IQR 5.5%, round spread 6.1%, drift 11.2%, 1 outlier
- compute/ndarray-sum-gpu-f32-throughput (4,096): IQR 0.4%, round spread 0.3%, drift 0.6%, 2 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (256): IQR 5.6%, round spread 5.0%, drift 6.4%, 5 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (1,024): IQR 0.7%, round spread 0.5%, drift 4.7%, 2 outliers
- compute/ndarray-var-gpu-f32-throughput (256): IQR 102.1%, round spread 102.2%, drift 108.8%, 0 outliers
- compute/readbackring-read-throughput (262,144): IQR 41.3%, round spread 48.0%, drift 37.8%, 0 outliers
- compute/readbackring-read-throughput (1,048,576): IQR 12.7%, round spread 9.1%, drift 15.8%, 0 outliers
- compute/readbackring-read-throughput (8,388,608): IQR 17.5%, round spread 21.7%, drift 20.7%, 0 outliers
- compute/storagebuffer-write-throughput (65,536): IQR 1.6%, round spread 1.2%, drift 1.4%, 3 outliers
- interact/renderer-pointcloud-pick-latency (65,536): IQR 37.3%, round spread 42.8%, drift 5.6%, 0 outliers
- interact/renderer-pointcloud-pick-latency (262,144): IQR 11.4%, round spread 4.9%, drift 18.0%, 2 outliers
- interop/python-copyinto-gpundarray-view-throughput (1,048,576): IQR 1.6%, round spread 2.8%, drift 5.6%, 2 outliers
- interop/python-copyinto-gpundarray-view-throughput (4,194,304): IQR 21.3%, round spread 23.1%, drift 1.3%, 6 outliers
- interop/python-copyinto-gpundarray-view-throughput (16,777,216): IQR 15.4%, round spread 16.7%, drift 1.1%, 5 outliers
- interop/python-to-cpundarray-fortran-throughput (4,194,304): IQR 8.5%, round spread 10.2%, drift 1.6%, 0 outliers
- interop/python-to-cpundarray-fortran-throughput (16,777,216): IQR 0.4%, round spread 0.4%, drift 1.5%, 3 outliers
- interop/python-to-gpundarray-strided-throughput (1,048,576): IQR 22.0%, round spread 26.1%, drift 13.4%, 2 outliers
- interop/python-to-gpundarray-strided-throughput (4,194,304): IQR 15.6%, round spread 5.2%, drift 29.4%, 0 outliers
- interop/python-to-gpundarray-strided-throughput (16,777,216): IQR 4.4%, round spread 3.5%, drift 3.9%, 3 outliers
- interop/python-to-gpundarray-throughput (1,048,576): IQR 54.6%, round spread 96.2%, drift 33.9%, 5 outliers
- interop/python-to-gpundarray-throughput (4,194,304): IQR 16.8%, round spread 34.5%, drift 17.4%, 3 outliers
- interop/python-to-gpundarray-throughput (16,777,216): IQR 40.4%, round spread 40.9%, drift 0.4%, 6 outliers
- interop/webassembly-view-copy-throughput (1,048,576): IQR 1.8%, round spread 2.3%, drift 4.0%, 2 outliers
- math/mat4d-mul-throughput (250,000): IQR 1.3%, round spread 3.9%, drift 2.7%, 4 outliers
- math/mat4d-mul-throughput (1,000,000): IQR 12.8%, round spread 13.1%, drift 3.0%, 7 outliers
- math/mat4d-mul-throughput (4,000,000): IQR 54.1%, round spread 54.5%, drift 2.5%, 6 outliers
- math/mat4f-mul-throughput (4,000,000): IQR 1.1%, round spread 0.9%, drift 1.6%, 2 outliers
- objects/glyphfield-set-cpu-data-upload-throughput (16,384): IQR 2.9%, round spread 2.0%, drift 2.1%, 2 outliers
- objects/latticespace-set-data-upload-throughput (16,384): IQR 15.6%, round spread 13.6%, drift 14.3%, 0 outliers
- objects/latticespace-set-data-upload-throughput (131,072): IQR 25.0%, round spread 12.2%, drift 27.7%, 0 outliers
- objects/latticespace-set-data-upload-throughput (524,288): IQR 32.0%, round spread 9.2%, drift 4.2%, 0 outliers
- objects/pointcloud-set-data-upload-throughput (131,072): IQR 1.1%, round spread 0.5%, drift 1.5%, 2 outliers
- objects/splatfield-refresh-wasm-upload-throughput (131,072): IQR 1.2%, round spread 5.6%, drift 17.6%, 3 outliers
- render/renderer-antialias-render-frame (1,280): IQR 7.3%, round spread 3.9%, drift 10.8%, 1 outlier
- render/renderer-data-material-render-frame (262,144): IQR 1.7%, round spread 0.8%, drift 1.6%, 2 outliers
- render/renderer-data-material-render-frame (8,388,608): IQR 0.6%, round spread 0.5%, drift 0.3%, 2 outliers
- render/renderer-directional-shadows-render-frame (8): IQR 5.4%, round spread 3.5%, drift 7.7%, 3 outliers
- render/renderer-frustum-culling-render-frame (128): IQR 5.0%, round spread 7.3%, drift 24.3%, 2 outliers
- render/renderer-glyphfield-render-frame (16,384): IQR 8.5%, round spread 8.5%, drift 1.8%, 6 outliers
- render/renderer-glyphfield-render-frame (131,072): IQR 10.9%, round spread 11.1%, drift 0.7%, 6 outliers
- render/renderer-glyphfield-render-frame (524,288): IQR 0.8%, round spread 2.5%, drift 2.8%, 3 outliers
- render/renderer-many-meshes-render-frame (64): IQR 6.2%, round spread 6.4%, drift 3.3%, 2 outliers
- render/renderer-mesh-render-frame (262,144): IQR 54.0%, round spread 51.3%, drift 248.4%, 3 outliers
- render/renderer-mesh-render-frame (2,097,152): IQR 0.9%, round spread 0.1%, drift 1.0%, 2 outliers
- render/renderer-mesh-render-frame (8,388,608): IQR 0.9%, round spread 1.1%, drift 0.4%, 2 outliers
- render/renderer-nodelink-render-frame (1,024): IQR 25.3%, round spread 4.7%, drift 26.7%, 6 outliers
- render/renderer-pointcloud-render-frame (65,536): IQR 2.2%, round spread 0.2%, drift 1.8%, 2 outliers
- render/renderer-splatfield-render-frame (65,536): IQR 0.5%, round spread 0.9%, drift 2.7%, 4 outliers
- render/renderer-transmission-mesh-render-frame (1,024): IQR 6.9%, round spread 4.8%, drift 11.8%, 0 outliers
- render/renderer-transparent-mesh-render-frame (1,024): IQR 7.7%, round spread 10.8%, drift 3.5%, 0 outliers
- scaling/scale-service-percentile-stats-latency (65,536): IQR 22.9%, round spread 21.7%, drift 15.2%, 0 outliers
- scaling/scale-service-percentile-stats-latency (1,048,576): IQR 18.8%, round spread 25.2%, drift 21.4%, 0 outliers
- scaling/scale-service-percentile-stats-latency (16,777,216): IQR 5.6%, round spread 9.5%, drift 11.5%, 1 outlier

## GPU timing

| Benchmark | Size | Wall median | GPU median | GPU ÷ wall | GPU IQR |
|---|---:|---:|---:|---:|---:|
| compute/compute-dispatch-batch-throughput | 16 | 2.995e+05 dispatches/s | 3.13e+05 dispatches/s | 1.04 | 5.0% |
| compute/compute-dispatch-batch-throughput | 256 | 1.089e+06 dispatches/s | 1.104e+06 dispatches/s | 1.01 | 1.8% |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.127e+06 dispatches/s | 1.148e+06 dispatches/s | 1.02 | 1.5% |
| compute/kernels-add-f32-throughput | 65,536 | 17.15 GB/s | 17.65 GB/s | 1.03 | 4.3% |
| compute/kernels-add-f32-throughput | 1,048,576 | 274.1 GB/s | 283 GB/s | 1.03 | 3.9% |
| compute/kernels-add-f32-throughput | 8,388,608 | 243.3 GB/s | 247.3 GB/s | 1.02 | 0.2% |
| compute/kernels-add-f32-throughput | 16,777,216 | 246 GB/s | 250.4 GB/s | 1.02 | 0.2% |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.193e+09 elements/s | 1.229e+09 elements/s | 1.03 | 8.3% |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.899e+10 elements/s | 1.991e+10 elements/s | 1.05 | 5.4% |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.239e+10 elements/s | 5.31e+10 elements/s | 1.01 | 0.0% |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.347e+10 elements/s | 5.401e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.164e+09 elements/s | 1.213e+09 elements/s | 1.04 | 5.1% |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.885e+10 elements/s | 1.968e+10 elements/s | 1.04 | 4.4% |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.232e+10 elements/s | 5.301e+10 elements/s | 1.01 | 1.7% |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.366e+10 elements/s | 5.399e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-axpy-f32-throughput | 65,536 | 16.05 GB/s | 16.82 GB/s | 1.05 | 2.7% |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 242.2 GB/s | 252.8 GB/s | 1.04 | 2.9% |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 243.5 GB/s | 247.2 GB/s | 1.02 | 0.2% |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 245.2 GB/s | 249.9 GB/s | 1.02 | 0.3% |
| compute/kernels-compact-f32-throughput | 8,388,608 | 8.009e+09 elements/s | 8.247e+09 elements/s | 1.03 | 1.2% |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.105e+09 elements/s | 8.316e+09 elements/s | 1.03 | 0.3% |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.107e+09 elements/s | 7.185e+09 elements/s | 1.01 | 1.7% |
| compute/kernels-compact-u32-throughput | 8,388,608 | 8.008e+09 elements/s | 8.262e+09 elements/s | 1.03 | 0.4% |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.125e+09 elements/s | 8.316e+09 elements/s | 1.02 | 0.3% |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.068e+09 elements/s | 7.163e+09 elements/s | 1.01 | 1.1% |
| compute/kernels-dot-f32-throughput | 65,536 | 1.182e+09 elements/s | 1.231e+09 elements/s | 1.04 | 5.4% |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.906e+10 elements/s | 1.988e+10 elements/s | 1.04 | 4.0% |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.821e+10 elements/s | 2.857e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.903e+10 elements/s | 2.93e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.379e+09 elements/s | 1.413e+09 elements/s | 1.02 | 2.1% |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.168e+10 elements/s | 2.249e+10 elements/s | 1.04 | 3.7% |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.597e+10 elements/s | 5.68e+10 elements/s | 1.01 | 0.7% |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 5.99e+10 elements/s | 6.055e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.481 GFLOP/s | 5.587 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 10.92 GFLOP/s | 11.11 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.68 GFLOP/s | 22.02 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.28 GFLOP/s | 43.94 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.27 GFLOP/s | 87.62 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 140.5 GFLOP/s | 143.1 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 259.8 GFLOP/s | 263.8 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 379.2 GFLOP/s | 387 GFLOP/s | 1.02 | 0.9% |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 3.952 GFLOP/s | 4.059 GFLOP/s | 1.03 | 3.9% |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.56 GFLOP/s | 13.67 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.68 GFLOP/s | 22.01 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.55 GFLOP/s | 21.03 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.45 GFLOP/s | 71.56 GFLOP/s | 1.02 | 1.1% |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 133 GFLOP/s | 135 GFLOP/s | 1.02 | 1.0% |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 258.5 GFLOP/s | 263.5 GFLOP/s | 1.02 | 0.8% |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 359.2 GFLOP/s | 372.2 GFLOP/s | 1.04 | 1.9% |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.694 GFLOP/s | 1.731 GFLOP/s | 1.02 | 0.6% |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.363 GFLOP/s | 3.438 GFLOP/s | 1.02 | 0.6% |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.718 GFLOP/s | 6.851 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.41 GFLOP/s | 13.69 GFLOP/s | 1.02 | 0.8% |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 26.76 GFLOP/s | 27.28 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.37 GFLOP/s | 45.33 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 73.29 GFLOP/s | 74.29 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.5 GFLOP/s | 124.3 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 1.026 GFLOP/s | 1.056 GFLOP/s | 1.03 | 8.9% |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.632 GFLOP/s | 3.657 GFLOP/s | 1.01 | 1.3% |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.741 GFLOP/s | 6.854 GFLOP/s | 1.02 | 0.7% |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.513 GFLOP/s | 7.591 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.79 GFLOP/s | 20.05 GFLOP/s | 1.01 | 2.7% |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.23 GFLOP/s | 37.62 GFLOP/s | 1.01 | 3.5% |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.2 GFLOP/s | 71.86 GFLOP/s | 1.02 | 2.7% |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 103.8 GFLOP/s | 107.9 GFLOP/s | 1.04 | 3.8% |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7872 GFLOP/s | 0.7929 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.57 GFLOP/s | 1.581 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.123 GFLOP/s | 3.144 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.245 GFLOP/s | 6.288 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.5 GFLOP/s | 12.58 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.56 GFLOP/s | 24.68 GFLOP/s | 1 | 0.3% |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.44 GFLOP/s | 43.83 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.24 GFLOP/s | 69.76 GFLOP/s | 1.01 | 0.7% |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6324 GFLOP/s | 0.6763 GFLOP/s | 1.07 | 1.9% |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.538 GFLOP/s | 1.555 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.123 GFLOP/s | 3.143 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.584 GFLOP/s | 5.629 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.619 GFLOP/s | 8.796 GFLOP/s | 1.02 | 0.6% |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3865 GFLOP/s | 0.3939 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2763 GFLOP/s | 0.2807 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2498 GFLOP/s | 0.2527 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4949 GFLOP/s | 0.5029 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.984 GFLOP/s | 1 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.972 GFLOP/s | 2.001 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.94 GFLOP/s | 3.996 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.816 GFLOP/s | 7.931 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.19 GFLOP/s | 15.4 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.44 GFLOP/s | 27.78 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.1676 GFLOP/s | 0.1737 GFLOP/s | 1.04 | 2.5% |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.4736 GFLOP/s | 0.4781 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9842 GFLOP/s | 0.9992 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.821 GFLOP/s | 1.837 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.929 GFLOP/s | 2.974 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.119 GFLOP/s | 0.1221 GFLOP/s | 1.03 | 0.5% |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1193 GFLOP/s | 0.1226 GFLOP/s | 1.03 | 1.2% |
| compute/kernels-matmul-c64-throughput | 128 | 339.2 GFLOP/s | 357.8 GFLOP/s | 1.05 | 1.6% |
| compute/kernels-matmul-c64-throughput | 256 | 2246 GFLOP/s | 2280 GFLOP/s | 1.02 | 3.7% |
| compute/kernels-matmul-c64-throughput | 512 | 2946 GFLOP/s | 2983 GFLOP/s | 1.01 | 1.8% |
| compute/kernels-matmul-c64-throughput | 1,024 | 3047 GFLOP/s | 3093 GFLOP/s | 1.02 | 3.1% |
| compute/kernels-matmul-c64-throughput | 2,048 | 2946 GFLOP/s | 2998 GFLOP/s | 1.02 | 2.6% |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 441.3 GFLOP/s | 457.6 GFLOP/s | 1.04 | 7.1% |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1060 GFLOP/s | 1071 GFLOP/s | 1.01 | 0.6% |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1177 GFLOP/s | 1212 GFLOP/s | 1.03 | 0.9% |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1193 GFLOP/s | 1230 GFLOP/s | 1.03 | 3.0% |
| compute/kernels-matmul-f32-throughput | 128 | 83.31 GFLOP/s | 88.06 GFLOP/s | 1.06 | 2.2% |
| compute/kernels-matmul-f32-throughput | 256 | 681.1 GFLOP/s | 712 GFLOP/s | 1.05 | 2.2% |
| compute/kernels-matmul-f32-throughput | 512 | 1158 GFLOP/s | 1174 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-matmul-f32-throughput | 1,024 | 1234 GFLOP/s | 1260 GFLOP/s | 1.02 | 1.4% |
| compute/kernels-matmul-f32-throughput | 2,048 | 1218 GFLOP/s | 1262 GFLOP/s | 1.04 | 1.0% |
| compute/kernels-matmul-f32-throughput | 4,096 | 1175 GFLOP/s | 1193 GFLOP/s | 1.02 | 1.0% |
| compute/kernels-matmul-u32-throughput | 128 | 80.88 Gops/s | 84.86 Gops/s | 1.05 | 13.3% |
| compute/kernels-matmul-u32-throughput | 256 | 663.8 Gops/s | 697.4 Gops/s | 1.05 | 2.6% |
| compute/kernels-matmul-u32-throughput | 512 | 1173 Gops/s | 1190 Gops/s | 1.01 | 0.1% |
| compute/kernels-matmul-u32-throughput | 1,024 | 1254 Gops/s | 1288 Gops/s | 1.03 | 1.0% |
| compute/kernels-matmul-u32-throughput | 2,048 | 1259 Gops/s | 1300 Gops/s | 1.03 | 1.3% |
| compute/kernels-matmul-u32-throughput | 4,096 | 1201 Gops/s | 1221 Gops/s | 1.02 | 1.3% |
| compute/kernels-min-f32-throughput | 65,536 | 1.164e+09 elements/s | 1.227e+09 elements/s | 1.05 | 3.3% |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.886e+10 elements/s | 1.971e+10 elements/s | 1.04 | 5.3% |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.24e+10 elements/s | 5.289e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.36e+10 elements/s | 5.413e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.316e+09 elements/s | 1.371e+09 elements/s | 1.04 | 1.4% |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 2.092e+10 elements/s | 2.171e+10 elements/s | 1.04 | 2.6% |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.021e+10 elements/s | 1.041e+10 elements/s | 1.02 | 0.2% |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.299e+09 elements/s | 1.369e+09 elements/s | 1.05 | 2.6% |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.02e+10 elements/s | 2.116e+10 elements/s | 1.05 | 5.7% |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.518e+10 elements/s | 5.593e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.938e+10 elements/s | 5.983e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.334e+09 elements/s | 1.4e+09 elements/s | 1.05 | 2.4% |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.081e+10 elements/s | 2.206e+10 elements/s | 1.06 | 9.9% |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.974e+10 elements/s | 2.999e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.033e+10 elements/s | 3.061e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.163e+09 elements/s | 1.219e+09 elements/s | 1.05 | 5.1% |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.882e+10 elements/s | 1.963e+10 elements/s | 1.04 | 3.5% |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.511e+10 elements/s | 1.529e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.523e+10 elements/s | 1.548e+10 elements/s | 1.02 | 0.2% |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 1.153e+08 elements/s | 1.192e+08 elements/s | 1.03 | 4.2% |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 4.551e+08 elements/s | 4.571e+08 elements/s | 1 | 2.0% |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 5.872e+08 elements/s | 6.026e+08 elements/s | 1.03 | 1.3% |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 4.623e+08 elements/s | 4.747e+08 elements/s | 1.03 | 4.4% |
| compute/kernels-sort-u32-throughput | 16,384 | 1.194e+08 keys/s | 1.238e+08 keys/s | 1.04 | 6.1% |
| compute/kernels-sort-u32-throughput | 262,144 | 6.4e+08 keys/s | 6.522e+08 keys/s | 1.02 | 0.3% |
| compute/kernels-sort-u32-throughput | 2,097,152 | 9.194e+08 keys/s | 9.389e+08 keys/s | 1.02 | 0.3% |
| compute/kernels-sort-u32-throughput | 16,777,216 | 8.101e+08 keys/s | 8.245e+08 keys/s | 1.02 | 1.3% |
| compute/kernels-sum-f32-throughput | 65,536 | 9.493e+08 elements/s | 1.045e+09 elements/s | 1.1 | 83.6% |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.86e+10 elements/s | 1.939e+10 elements/s | 1.04 | 3.7% |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.71e+10 elements/s | 4.75e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.85e+10 elements/s | 4.88e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.389e+10 elements/s | 1.426e+10 elements/s | 1.03 | 21.3% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.824e+10 elements/s | 3.892e+10 elements/s | 1.02 | 0.2% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.975e+10 elements/s | 4.028e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.258e+09 elements/s | 1.319e+09 elements/s | 1.05 | 28.6% |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.804e+10 elements/s | 1.84e+10 elements/s | 1.02 | 7.0% |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.466e+10 elements/s | 1.489e+10 elements/s | 1.02 | 0.1% |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.548e+09 elements/s | 4.745e+09 elements/s | 1.04 | 4.9% |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.584e+10 elements/s | 3.738e+10 elements/s | 1.04 | 5.1% |
| compute/ndarray-max-gpu-u16-throughput | 256 | 8.96e+10 elements/s | 9.063e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.26e+09 elements/s | 1.356e+09 elements/s | 1.08 | 3.5% |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.156e+10 elements/s | 1.204e+10 elements/s | 1.04 | 3.4% |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.802e+10 elements/s | 2.842e+10 elements/s | 1.01 | 0.5% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.818e+08 elements/s | 1.017e+09 elements/s | 1.04 | 3.3% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.445e+10 elements/s | 1.475e+10 elements/s | 1.02 | 2.6% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.792e+10 elements/s | 1.827e+10 elements/s | 1.02 | 0.6% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 2.492e+09 elements/s | 2.624e+09 elements/s | 1.05 | 68.3% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.911e+10 elements/s | 1.937e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.237e+10 elements/s | 2.258e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.629e+08 elements/s | 4.69e+08 elements/s | 1.01 | 0.3% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 8.022e+09 elements/s | 8.126e+09 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.116e+10 elements/s | 1.132e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 1.978e+09 elements/s | 2.086e+09 elements/s | 1.05 | 12.0% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.81e+09 elements/s | 5.064e+09 elements/s | 1.05 | 3.3% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.041e+10 elements/s | 1.093e+10 elements/s | 1.05 | 1.8% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 3.362e+09 elements/s | 3.906e+09 elements/s | 1.16 | 65.6% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.051e+10 elements/s | 1.096e+10 elements/s | 1.04 | 3.7% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.605e+10 elements/s | 1.624e+10 elements/s | 1.01 | 0.6% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.831e+09 elements/s | 4.102e+09 elements/s | 1.07 | 11.6% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.131e+10 elements/s | 1.144e+10 elements/s | 1.01 | 0.5% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.132e+10 elements/s | 1.167e+10 elements/s | 1.03 | 1.4% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 3.43e+09 elements/s | 4.329e+09 elements/s | 1.26 | 48.0% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.256e+10 elements/s | 1.269e+10 elements/s | 1.01 | 0.6% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.303e+10 elements/s | 1.323e+10 elements/s | 1.01 | 0.9% |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 6.806e+08 elements/s | 8.457e+08 elements/s | 1.24 | 107.9% |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.095e+10 elements/s | 2.203e+10 elements/s | 1.05 | 4.3% |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.673e+10 elements/s | 5.743e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.698e+08 elements/s | 9.847e+08 elements/s | 1.02 | 5.7% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.963e+10 elements/s | 2.008e+10 elements/s | 1.02 | 0.5% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.667e+10 elements/s | 5.747e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-var-gpu-f32-throughput | 256 | 3.25e+08 elements/s | 3.336e+08 elements/s | 1.03 | 112.3% |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.422e+10 elements/s | 1.44e+10 elements/s | 1.01 | 5.6% |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.798e+10 elements/s | 2.837e+10 elements/s | 1.01 | 0.2% |
| compute/storagebuffer-write-throughput | 65,536 | 3.265e+09 bytes/s | 3.317e+09 bytes/s | 1.02 | 2.2% |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.079e+09 bytes/s | 4.186e+09 bytes/s | 1.03 | 3.5% |
| compute/storagebuffer-write-throughput | 8,388,608 | 5.99e+09 bytes/s | 6.106e+09 bytes/s | 1.02 | 3.2% |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.665e+09 bytes/s | 9.023e+09 bytes/s | 1.04 | 1.3% |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.677e+09 bytes/s | 2.771e+09 bytes/s | 1.03 | 19.8% |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.73e+09 bytes/s | 4.774e+09 bytes/s | 1.01 | 13.7% |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.393e+08 bytes/s | 1.332e+09 bytes/s | 1.59 | 28.2% |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 1.004e+09 bytes/s | 1.067e+09 bytes/s | 1.06 | 16.9% |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.312e+09 bytes/s | 1.339e+09 bytes/s | 1.02 | 4.3% |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.387e+07 instances/s | 6.517e+07 instances/s | 1.02 | 3.0% |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.451e+07 instances/s | 6.591e+07 instances/s | 1.02 | 1.7% |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.453e+07 instances/s | 9.476e+07 instances/s | 1 | 2.4% |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.269e+08 cells/s | 3.584e+08 cells/s | 1.1 | 9.1% |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.186e+08 cells/s | 5.351e+08 cells/s | 1.03 | 4.3% |
| objects/latticespace-set-data-upload-throughput | 524,288 | 5.916e+08 cells/s | 6.337e+08 cells/s | 1.07 | 6.6% |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.564e+07 nodes/s | 7.817e+07 nodes/s | 1.03 | 6.8% |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.515e+07 nodes/s | 8.871e+07 nodes/s | 1.04 | 3.8% |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.076e+08 nodes/s | 1.103e+08 nodes/s | 1.03 | 6.3% |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.497e+08 points/s | 2.547e+08 points/s | 1.02 | 1.5% |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.594e+08 points/s | 2.658e+08 points/s | 1.02 | 1.8% |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.81e+08 points/s | 3.899e+08 points/s | 1.02 | 2.3% |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 5.997e+07 splats/s | 6.127e+07 splats/s | 1.02 | 2.6% |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.406e+07 splats/s | 6.547e+07 splats/s | 1.02 | 1.4% |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.432e+07 splats/s | 9.458e+07 splats/s | 1 | 2.3% |

## Operation detail

| Benchmark | Size | Operation median | Operation p95 | Submit median | Submit p95 |
|---|---:|---:|---:|---:|---:|
| compute/compute-create-pipeline-latency | 1 | 0.825 ms | 0.9115 ms | 0.09 ms | 0.1305 ms |
| compute/compute-create-pipeline-latency | 8 | 4.38 ms | 7.34 ms | 0.185 ms | 0.3302 ms |
| compute/compute-create-pipeline-latency | 32 | 23.27 ms | 28.28 ms | 0.525 ms | 1.154 ms |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.732 ms | 3.67 ms | 0.12 ms | 0.195 ms |
| interact/renderer-pointcloud-pick-latency | 262,144 | 2.98 ms | 4.314 ms | 0.155 ms | 0.235 ms |
| render/renderer-antialias-render-frame | 1,280 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-antialias-render-frame | 2,400 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-antialias-render-frame | 3,200 | 0.025 ms | 0.05 ms | 0.025 ms | 0.05 ms |
| render/renderer-data-material-render-frame | 262,144 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-data-material-render-frame | 2,097,152 | 0.02 ms | 0.045 ms | 0.02 ms | 0.045 ms |
| render/renderer-data-material-render-frame | 8,388,608 | 0.05 ms | 0.26 ms | 0.05 ms | 0.255 ms |
| render/renderer-directional-shadows-render-frame | 8 | 0.025 ms | 0.035 ms | 0.025 ms | 0.035 ms |
| render/renderer-directional-shadows-render-frame | 128 | 0.1 ms | 0.125 ms | 0.1 ms | 0.125 ms |
| render/renderer-directional-shadows-render-frame | 512 | 0.31 ms | 0.365 ms | 0.31 ms | 0.3632 ms |
| render/renderer-frustum-culling-render-frame | 128 | 0.025 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.15 ms | 0.18 ms | 0.15 ms | 0.18 ms |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.555 ms | 0.66 ms | 0.555 ms | 0.66 ms |
| render/renderer-glyphfield-render-frame | 16,384 | 0.015 ms | 0.03 ms | 0.015 ms | 0.03 ms |
| render/renderer-glyphfield-render-frame | 131,072 | 0.0575 ms | 0.336 ms | 0.055 ms | 0.3263 ms |
| render/renderer-glyphfield-render-frame | 524,288 | 0.085 ms | 0.6042 ms | 0.085 ms | 0.58 ms |
| render/renderer-latticespace-render-frame | 32,768 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-latticespace-render-frame | 262,144 | 0.035 ms | 0.095 ms | 0.035 ms | 0.09 ms |
| render/renderer-latticespace-render-frame | 1,000,000 | 0.075 ms | 0.4448 ms | 0.07 ms | 0.4297 ms |
| render/renderer-many-meshes-render-frame | 64 | 0.02 ms | 0.025 ms | 0.02 ms | 0.025 ms |
| render/renderer-many-meshes-render-frame | 1,024 | 0.1 ms | 0.12 ms | 0.1 ms | 0.12 ms |
| render/renderer-many-meshes-render-frame | 4,096 | 0.36 ms | 0.42 ms | 0.36 ms | 0.42 ms |
| render/renderer-many-pointclouds-render-frame | 16 | 0.02 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-many-pointclouds-render-frame | 256 | 0.13 ms | 0.17 ms | 0.13 ms | 0.17 ms |
| render/renderer-many-pointclouds-render-frame | 1,024 | 0.485 ms | 0.6172 ms | 0.485 ms | 0.615 ms |
| render/renderer-mesh-render-frame | 262,144 | 0.015 ms | 0.04 ms | 0.015 ms | 0.035 ms |
| render/renderer-mesh-render-frame | 2,097,152 | 0.02 ms | 0.045 ms | 0.015 ms | 0.045 ms |
| render/renderer-mesh-render-frame | 8,388,608 | 0.055 ms | 0.3025 ms | 0.055 ms | 0.2925 ms |
| render/renderer-mixed-materials-render-frame | 64 | 0.025 ms | 0.035 ms | 0.025 ms | 0.035 ms |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.145 ms | 0.17 ms | 0.145 ms | 0.17 ms |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.545 ms | 0.64 ms | 0.545 ms | 0.635 ms |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.04 ms | 0.085 ms | 0.04 ms | 0.085 ms |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 0.1575 ms | 0.5375 ms | 0.155 ms | 0.5312 ms |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 0.65 ms | 1.973 ms | 0.6425 ms | 1.959 ms |
| render/renderer-nodelink-render-frame | 1,024 | 0.015 ms | 0.03 ms | 0.015 ms | 0.03 ms |
| render/renderer-nodelink-render-frame | 16,384 | 0.045 ms | 0.1223 ms | 0.045 ms | 0.12 ms |
| render/renderer-nodelink-render-frame | 65,536 | 0.09 ms | 0.4465 ms | 0.09 ms | 0.4232 ms |
| render/renderer-occlusion-culling-render-frame | 64 | 0.05 ms | 0.07 ms | 0.05 ms | 0.07 ms |
| render/renderer-occlusion-culling-render-frame | 512 | 0.27 ms | 0.32 ms | 0.265 ms | 0.32 ms |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.085 ms | 1.252 ms | 1.08 ms | 1.247 ms |
| render/renderer-pointcloud-render-frame | 65,536 | 0.01 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-pointcloud-render-frame | 262,144 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-pointcloud-render-frame | 1,048,576 | 0.035 ms | 0.1573 ms | 0.035 ms | 0.15 ms |
| render/renderer-splatfield-render-frame | 65,536 | 0.01 ms | 0.03 ms | 0.01 ms | 0.025 ms |
| render/renderer-splatfield-render-frame | 262,144 | 0.03 ms | 0.08225 ms | 0.025 ms | 0.08 ms |
| render/renderer-splatfield-render-frame | 1,048,576 | 0.04 ms | 0.19 ms | 0.035 ms | 0.185 ms |
| render/renderer-transmission-mesh-render-frame | 16 | 0.025 ms | 0.035 ms | 0.025 ms | 0.035 ms |
| render/renderer-transmission-mesh-render-frame | 256 | 0.145 ms | 0.18 ms | 0.145 ms | 0.18 ms |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.515 ms | 0.6143 ms | 0.515 ms | 0.61 ms |
| render/renderer-transparent-mesh-render-frame | 64 | 0.04 ms | 0.05 ms | 0.04 ms | 0.05 ms |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.475 ms | 0.59 ms | 0.475 ms | 0.5892 ms |
| render/renderer-transparent-mesh-render-frame | 4,096 | 1.915 ms | 2.166 ms | 1.915 ms | 2.165 ms |
| scaling/scale-service-percentile-stats-latency | 65,536 | 5.932 ms | 9.722 ms | 5.545 ms | 8.215 ms |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 7.127 ms | 10.63 ms | 6.145 ms | 8.842 ms |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 14.58 ms | 17.11 ms | 11.85 ms | 14.46 ms |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 20.03 ms | 23.63 ms | 17.49 ms | 20.99 ms |
