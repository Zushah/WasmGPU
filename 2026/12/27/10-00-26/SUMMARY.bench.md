# WasmGPU benchmark report

## Environment

- Timestamp: 2026-12-27T15:00:26.891Z
- Commit: [`2995edb`](https://github.com/Zushah/WasmGPU/commit/2995edba6829181cfb185a950def8cd9423c8bb8)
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
- GPU completion probe: median 0.15 ms, p95 2.44 ms, 11% over 1 ms
- Duration: 24.8 min

## Results

| Benchmark | Size | Median | Mean | p95 |
|---|---:|---:|---:|---:|
| compute/compute-create-pipeline-latency | 1 | 0.8325 ms | 0.8447 | 0.951 |
| compute/compute-create-pipeline-latency | 8 | 4.445 ms | 4.756 | 6.347 |
| compute/compute-create-pipeline-latency | 32 | 22.63 ms | 23.35 | 28.74 |
| compute/compute-dispatch-batch-throughput | 16 | 3.032e+05 dispatches/s | 2.997e+05 | 3.283e+05 |
| compute/compute-dispatch-batch-throughput | 256 | 1.096e+06 dispatches/s | 1.093e+06 | 1.106e+06 |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.113e+06 dispatches/s | 1.115e+06 | 1.128e+06 |
| compute/cpundarray-index-get-set-throughput | 65,536 | 3.243e+07 operations/s | 3.22e+07 | 3.272e+07 |
| compute/cpundarray-index-get-set-throughput | 262,144 | 3.192e+07 operations/s | 3.194e+07 | 3.221e+07 |
| compute/cpundarray-index-get-set-throughput | 1,048,576 | 3.167e+07 operations/s | 3.157e+07 | 3.199e+07 |
| compute/cpundarray-upload-to-gpu-throughput | 4,194,304 | 2.582e+09 bytes/s | 2.574e+09 | 2.607e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 16,777,216 | 2.58e+09 bytes/s | 2.578e+09 | 2.603e+09 |
| compute/cpundarray-upload-to-gpu-throughput | 33,554,432 | 2.592e+09 bytes/s | 2.684e+09 | 2.92e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 16,777,216 | 4.967e+09 bytes/s | 5.06e+09 | 5.308e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 25,165,824 | 5.127e+09 bytes/s | 5.172e+09 | 5.4e+09 |
| compute/gpundarray-readback-to-cpu-throughput | 33,554,432 | 5.215e+09 bytes/s | 5.202e+09 | 5.328e+09 |
| compute/kernels-add-f32-throughput | 65,536 | 17.38 GB/s | 16.93 | 18.19 |
| compute/kernels-add-f32-throughput | 1,048,576 | 267.7 GB/s | 264.2 | 278.2 |
| compute/kernels-add-f32-throughput | 8,388,608 | 242.8 GB/s | 242.9 | 244.8 |
| compute/kernels-add-f32-throughput | 16,777,216 | 245.7 GB/s | 245.8 | 248.8 |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.157e+09 elements/s | 1.145e+09 | 1.281e+09 |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.872e+10 elements/s | 1.878e+10 | 1.977e+10 |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.238e+10 elements/s | 5.239e+10 | 5.257e+10 |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.368e+10 elements/s | 5.36e+10 | 5.384e+10 |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.181e+09 elements/s | 1.162e+09 | 1.231e+09 |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.898e+10 elements/s | 1.86e+10 | 1.946e+10 |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.242e+10 elements/s | 5.225e+10 | 5.254e+10 |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.369e+10 elements/s | 5.354e+10 | 5.384e+10 |
| compute/kernels-axpy-f32-throughput | 65,536 | 16.28 GB/s | 16.22 | 16.87 |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 243.8 GB/s | 243.9 | 255.8 |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 242.3 GB/s | 242.1 | 244.2 |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 245 GB/s | 245 | 247.6 |
| compute/kernels-compact-f32-throughput | 8,388,608 | 7.973e+09 elements/s | 7.987e+09 | 8.099e+09 |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.134e+09 elements/s | 8.135e+09 | 8.207e+09 |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.099e+09 elements/s | 7.087e+09 | 7.163e+09 |
| compute/kernels-compact-u32-throughput | 8,388,608 | 8.033e+09 elements/s | 8.011e+09 | 8.116e+09 |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.087e+09 elements/s | 8.083e+09 | 8.202e+09 |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.076e+09 elements/s | 7.023e+09 | 7.241e+09 |
| compute/kernels-dot-f32-throughput | 65,536 | 1.179e+09 elements/s | 1.15e+09 | 1.237e+09 |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.902e+10 elements/s | 1.862e+10 | 1.982e+10 |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.824e+10 elements/s | 2.825e+10 | 2.845e+10 |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.892e+10 elements/s | 2.89e+10 | 2.911e+10 |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.372e+09 elements/s | 1.341e+09 | 1.435e+09 |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.19e+10 elements/s | 2.126e+10 | 2.316e+10 |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.594e+10 elements/s | 5.602e+10 | 5.636e+10 |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 6.027e+10 elements/s | 6.003e+10 | 6.034e+10 |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.5 GFLOP/s | 5.486 | 5.555 |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 10.96 GFLOP/s | 10.95 | 11.04 |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.66 GFLOP/s | 21.67 | 21.96 |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.27 GFLOP/s | 43.21 | 43.5 |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.42 GFLOP/s | 86.32 | 87.14 |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 141.3 GFLOP/s | 141.3 | 142.7 |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 260.3 GFLOP/s | 260.3 | 262.5 |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 382.8 GFLOP/s | 383 | 387.6 |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 3.916 GFLOP/s | 3.901 | 4.132 |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.6 GFLOP/s | 13.59 | 13.73 |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.67 GFLOP/s | 21.67 | 21.79 |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.57 GFLOP/s | 20.54 | 20.83 |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.67 GFLOP/s | 70.68 | 71.03 |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 134 GFLOP/s | 134 | 135 |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 260.6 GFLOP/s | 260.5 | 265.2 |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 367.9 GFLOP/s | 376.3 | 409.1 |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.703 GFLOP/s | 1.702 | 1.715 |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.396 GFLOP/s | 3.382 | 3.42 |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.766 GFLOP/s | 6.748 | 6.8 |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.51 GFLOP/s | 13.48 | 13.56 |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 26.8 GFLOP/s | 26.87 | 27.12 |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.53 GFLOP/s | 44.53 | 44.84 |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 72.87 GFLOP/s | 72.93 | 73.55 |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.4 GFLOP/s | 122.4 | 123.3 |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 0.995 GFLOP/s | 0.9929 | 1.103 |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.624 GFLOP/s | 3.626 | 3.64 |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.748 GFLOP/s | 6.755 | 6.83 |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.547 GFLOP/s | 7.544 | 7.615 |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.83 GFLOP/s | 19.81 | 19.86 |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.3 GFLOP/s | 37.3 | 37.68 |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.88 GFLOP/s | 71.15 | 73.35 |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 105.6 GFLOP/s | 106.3 | 115.1 |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7872 GFLOP/s | 0.7868 | 0.7887 |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.567 GFLOP/s | 1.565 | 1.57 |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.114 GFLOP/s | 3.112 | 3.126 |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.23 GFLOP/s | 6.183 | 6.248 |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.49 GFLOP/s | 12.49 | 12.52 |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.52 GFLOP/s | 24.51 | 24.57 |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.42 GFLOP/s | 43.3 | 43.48 |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.19 GFLOP/s | 69.19 | 69.41 |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6511 GFLOP/s | 0.6267 | 0.6819 |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.534 GFLOP/s | 1.538 | 1.55 |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.122 GFLOP/s | 3.117 | 3.129 |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.577 GFLOP/s | 5.574 | 5.586 |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.608 GFLOP/s | 8.591 | 8.69 |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3859 GFLOP/s | 0.3863 | 0.3898 |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2755 GFLOP/s | 0.2754 | 0.2769 |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2484 GFLOP/s | 0.2489 | 0.2505 |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4945 GFLOP/s | 0.4953 | 0.4992 |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.9843 GFLOP/s | 0.9841 | 0.9855 |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.968 GFLOP/s | 1.972 | 1.983 |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.937 GFLOP/s | 3.939 | 3.961 |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.805 GFLOP/s | 7.808 | 7.827 |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.18 GFLOP/s | 15.2 | 15.26 |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.43 GFLOP/s | 27.49 | 27.68 |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.166 GFLOP/s | 0.1645 | 0.1808 |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.4723 GFLOP/s | 0.4693 | 0.4747 |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9847 GFLOP/s | 0.9854 | 0.9906 |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.813 GFLOP/s | 1.816 | 1.828 |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.941 GFLOP/s | 2.942 | 2.961 |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.1187 GFLOP/s | 0.1186 | 0.12 |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1194 GFLOP/s | 0.1194 | 0.1207 |
| compute/kernels-matmul-c64-throughput | 128 | 332.4 GFLOP/s | 329.9 | 342.9 |
| compute/kernels-matmul-c64-throughput | 256 | 2253 GFLOP/s | 2203 | 2291 |
| compute/kernels-matmul-c64-throughput | 512 | 2964 GFLOP/s | 2947 | 2996 |
| compute/kernels-matmul-c64-throughput | 1,024 | 3011 GFLOP/s | 3027 | 3153 |
| compute/kernels-matmul-c64-throughput | 2,048 | 2948 GFLOP/s | 2928 | 3012 |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 451.6 GFLOP/s | 445 | 467 |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1058 GFLOP/s | 1059 | 1067 |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1175 GFLOP/s | 1178 | 1209 |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1182 GFLOP/s | 1187 | 1228 |
| compute/kernels-matmul-f32-throughput | 128 | 83.52 GFLOP/s | 79.7 | 86 |
| compute/kernels-matmul-f32-throughput | 256 | 664.7 GFLOP/s | 645 | 713.4 |
| compute/kernels-matmul-f32-throughput | 512 | 1156 GFLOP/s | 1156 | 1165 |
| compute/kernels-matmul-f32-throughput | 1,024 | 1231 GFLOP/s | 1227 | 1244 |
| compute/kernels-matmul-f32-throughput | 2,048 | 1217 GFLOP/s | 1222 | 1268 |
| compute/kernels-matmul-f32-throughput | 4,096 | 1177 GFLOP/s | 1174 | 1199 |
| compute/kernels-matmul-u32-throughput | 128 | 83.67 Gops/s | 82.38 | 85.79 |
| compute/kernels-matmul-u32-throughput | 256 | 684.4 Gops/s | 675.1 | 713.5 |
| compute/kernels-matmul-u32-throughput | 512 | 1171 Gops/s | 1170 | 1176 |
| compute/kernels-matmul-u32-throughput | 1,024 | 1253 Gops/s | 1253 | 1271 |
| compute/kernels-matmul-u32-throughput | 2,048 | 1261 Gops/s | 1259 | 1278 |
| compute/kernels-matmul-u32-throughput | 4,096 | 1198 Gops/s | 1198 | 1227 |
| compute/kernels-min-f32-throughput | 65,536 | 1.186e+09 elements/s | 1.146e+09 | 1.245e+09 |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.862e+10 elements/s | 1.844e+10 | 1.948e+10 |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.236e+10 elements/s | 5.238e+10 | 5.25e+10 |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.372e+10 elements/s | 5.368e+10 | 5.399e+10 |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.313e+09 elements/s | 1.313e+09 | 1.356e+09 |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 1.654e+10 elements/s | 1.781e+10 | 2.135e+10 |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.017e+10 elements/s | 1.016e+10 | 1.03e+10 |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.302e+09 elements/s | 1.294e+09 | 1.358e+09 |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.009e+10 elements/s | 1.958e+10 | 2.146e+10 |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.522e+10 elements/s | 5.528e+10 | 5.574e+10 |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.897e+10 elements/s | 5.909e+10 | 5.951e+10 |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.323e+09 elements/s | 1.322e+09 | 1.377e+09 |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.044e+10 elements/s | 2.048e+10 | 2.135e+10 |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.95e+10 elements/s | 2.953e+10 | 2.989e+10 |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.031e+10 elements/s | 3.029e+10 | 3.047e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.162e+09 elements/s | 1.141e+09 | 1.217e+09 |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.874e+10 elements/s | 1.868e+10 | 2.035e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.52e+10 elements/s | 1.516e+10 | 1.523e+10 |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.525e+10 elements/s | 1.525e+10 | 1.536e+10 |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 1.168e+08 elements/s | 1.159e+08 | 1.197e+08 |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 4.446e+08 elements/s | 4.484e+08 | 4.631e+08 |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 5.804e+08 elements/s | 5.846e+08 | 5.986e+08 |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 4.706e+08 elements/s | 4.672e+08 | 4.926e+08 |
| compute/kernels-sort-u32-throughput | 16,384 | 1.146e+08 keys/s | 1.16e+08 | 1.256e+08 |
| compute/kernels-sort-u32-throughput | 262,144 | 6.419e+08 keys/s | 6.422e+08 | 6.478e+08 |
| compute/kernels-sort-u32-throughput | 2,097,152 | 9.216e+08 keys/s | 9.227e+08 | 9.348e+08 |
| compute/kernels-sort-u32-throughput | 16,777,216 | 8.081e+08 keys/s | 8.063e+08 | 8.231e+08 |
| compute/kernels-sum-f32-throughput | 65,536 | 9.37e+08 elements/s | 8.061e+08 | 1.135e+09 |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.87e+10 elements/s | 1.854e+10 | 1.925e+10 |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.735e+10 elements/s | 4.726e+10 | 4.74e+10 |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.844e+10 elements/s | 4.827e+10 | 4.853e+10 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 1,048,576 | 9.305e+09 elements/s | 9.301e+09 | 9.419e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 8,388,608 | 4.872e+09 elements/s | 4.85e+09 | 4.964e+09 |
| compute/ndarray-cast-cpu-u8-f32-throughput | 16,777,216 | 4.538e+09 elements/s | 4.528e+09 | 4.596e+09 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.364e+10 elements/s | 1.433e+10 | 2.029e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.824e+10 elements/s | 3.813e+10 | 3.883e+10 |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.987e+10 elements/s | 3.984e+10 | 4.005e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 256 | 1.1e+10 elements/s | 1.101e+10 | 1.121e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 1,024 | 1.03e+10 elements/s | 1.028e+10 | 1.038e+10 |
| compute/ndarray-contiguous-cpu-broadcast-f32-throughput | 2,048 | 9.752e+09 elements/s | 9.735e+09 | 9.934e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 256 | 3.264e+09 elements/s | 3.282e+09 | 3.363e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 1,024 | 2.538e+09 elements/s | 2.541e+09 | 2.589e+09 |
| compute/ndarray-contiguous-cpu-f32-throughput | 2,048 | 1.803e+09 elements/s | 1.814e+09 | 1.847e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.29e+09 elements/s | 1.212e+09 | 1.327e+09 |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.8e+10 elements/s | 1.771e+10 | 1.808e+10 |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.468e+10 elements/s | 1.469e+10 | 1.479e+10 |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.659e+09 elements/s | 4.498e+09 | 4.767e+09 |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.639e+10 elements/s | 3.655e+10 | 3.796e+10 |
| compute/ndarray-max-gpu-u16-throughput | 256 | 9.021e+10 elements/s | 8.985e+10 | 9.05e+10 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 256 | 1.882e+08 elements/s | 1.877e+08 | 1.906e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 1,024 | 1.926e+08 elements/s | 1.926e+08 | 1.947e+08 |
| compute/ndarray-normalize-cpu-zscore-f32-throughput | 4,096 | 2.209e+08 elements/s | 2.207e+08 | 2.234e+08 |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.277e+09 elements/s | 1.205e+09 | 1.354e+09 |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.125e+10 elements/s | 1.135e+10 | 1.217e+10 |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.807e+10 elements/s | 2.798e+10 | 2.839e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.683e+08 elements/s | 9.38e+08 | 1.044e+09 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.46e+10 elements/s | 1.42e+10 | 1.466e+10 |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.791e+10 elements/s | 1.792e+10 | 1.823e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 3.181e+09 elements/s | 3.018e+09 | 3.345e+09 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.91e+10 elements/s | 1.912e+10 | 1.918e+10 |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.232e+10 elements/s | 2.227e+10 | 2.257e+10 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.627e+08 elements/s | 4.632e+08 | 4.655e+08 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 8.016e+09 elements/s | 8.013e+09 | 8.052e+09 |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.119e+10 elements/s | 1.12e+10 | 1.139e+10 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 64 | 6.091e+07 elements/s | 6.686e+07 | 7.965e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 128 | 6.316e+07 elements/s | 6.907e+07 | 8.232e+07 |
| compute/ndarray-resize-cpu-cubic-antialias-f32-throughput | 256 | 6.385e+07 elements/s | 7.037e+07 | 8.436e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 128 | 9.035e+07 elements/s | 8.773e+07 | 9.158e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 256 | 9.285e+07 elements/s | 9.026e+07 | 9.402e+07 |
| compute/ndarray-resize-cpu-linear-f32-throughput | 512 | 9.407e+07 elements/s | 9.143e+07 | 9.5e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 16 | 5.469e+07 elements/s | 5.104e+07 | 5.567e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 32 | 5.618e+07 elements/s | 5.207e+07 | 5.669e+07 |
| compute/ndarray-resize-cpu-tricubic-f32-throughput | 64 | 5.622e+07 elements/s | 5.192e+07 | 5.659e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 16 | 8.495e+07 elements/s | 8.103e+07 | 8.62e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 32 | 8.967e+07 elements/s | 8.539e+07 | 9.096e+07 |
| compute/ndarray-resize-cpu-trilinear-f32-throughput | 64 | 9.036e+07 elements/s | 8.559e+07 | 9.095e+07 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 1.989e+09 elements/s | 1.895e+09 | 2.136e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.781e+09 elements/s | 4.771e+09 | 4.916e+09 |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.041e+10 elements/s | 1.039e+10 | 1.054e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 1.99e+09 elements/s | 2.199e+09 | 3.606e+09 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.009e+10 elements/s | 1.003e+10 | 1.075e+10 |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.604e+10 elements/s | 1.601e+10 | 1.624e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.844e+09 elements/s | 3.458e+09 | 4.092e+09 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.133e+10 elements/s | 1.135e+10 | 1.157e+10 |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.155e+10 elements/s | 1.144e+10 | 1.173e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 4.17e+09 elements/s | 3.526e+09 | 4.551e+09 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.251e+10 elements/s | 1.239e+10 | 1.267e+10 |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.305e+10 elements/s | 1.303e+10 | 1.335e+10 |
| compute/ndarray-sum-cpu-f32-throughput | 256 | 1.213e+09 elements/s | 1.213e+09 | 1.222e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 1,024 | 1.18e+09 elements/s | 1.178e+09 | 1.189e+09 |
| compute/ndarray-sum-cpu-f32-throughput | 4,096 | 1.599e+09 elements/s | 1.597e+09 | 1.617e+09 |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 2.934e+08 elements/s | 4.861e+08 | 9.964e+08 |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.133e+10 elements/s | 2.076e+10 | 2.222e+10 |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.672e+10 elements/s | 5.675e+10 | 5.72e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.69e+08 elements/s | 9.577e+08 | 9.78e+08 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.959e+10 elements/s | 1.933e+10 | 1.978e+10 |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.675e+10 elements/s | 5.682e+10 | 5.723e+10 |
| compute/ndarray-var-cpu-f32-throughput | 256 | 5.96e+08 elements/s | 5.961e+08 | 6.043e+08 |
| compute/ndarray-var-cpu-f32-throughput | 1,024 | 5.804e+08 elements/s | 5.795e+08 | 5.861e+08 |
| compute/ndarray-var-cpu-f32-throughput | 4,096 | 7.79e+08 elements/s | 7.66e+08 | 7.856e+08 |
| compute/ndarray-var-gpu-f32-throughput | 256 | 5.459e+08 elements/s | 4.272e+08 | 5.641e+08 |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.411e+10 elements/s | 1.401e+10 | 1.462e+10 |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.806e+10 elements/s | 2.806e+10 | 2.831e+10 |
| compute/readbackring-read-throughput | 262,144 | 1.656e+08 bytes/s | 1.788e+08 | 2.658e+08 |
| compute/readbackring-read-throughput | 1,048,576 | 3.168e+08 bytes/s | 3.253e+08 | 3.977e+08 |
| compute/readbackring-read-throughput | 8,388,608 | 1.934e+09 bytes/s | 1.896e+09 | 2.001e+09 |
| compute/storagebuffer-write-throughput | 65,536 | 3.243e+09 bytes/s | 3.239e+09 | 3.412e+09 |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.062e+09 bytes/s | 4.055e+09 | 4.16e+09 |
| compute/storagebuffer-write-throughput | 8,388,608 | 6.064e+09 bytes/s | 6.063e+09 | 6.218e+09 |
| gltf/accessors-read-interleaved-vec3-throughput | 262,144 | 1.335e+08 elements/s | 1.336e+08 | 1.372e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 1,048,576 | 1.253e+08 elements/s | 1.25e+08 | 1.29e+08 |
| gltf/accessors-read-interleaved-vec3-throughput | 4,194,304 | 1.199e+08 elements/s | 1.197e+08 | 1.296e+08 |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.463 ms | 2.371 | 2.849 |
| interact/renderer-pointcloud-pick-latency | 262,144 | 3.006 ms | 3.033 | 3.234 |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.636e+09 bytes/s | 8.581e+09 | 8.786e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.651e+09 bytes/s | 2.838e+09 | 3.253e+09 |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.613e+09 bytes/s | 4.212e+09 | 4.875e+09 |
| interop/python-from-cpundarray-throughput | 1,048,576 | 3.765e+10 bytes/s | 3.739e+10 | 3.788e+10 |
| interop/python-from-cpundarray-throughput | 4,194,304 | 3.138e+10 bytes/s | 3.133e+10 | 3.196e+10 |
| interop/python-from-cpundarray-throughput | 16,777,216 | 1.98e+10 bytes/s | 1.969e+10 | 2.004e+10 |
| interop/python-from-gpundarray-throughput | 16,777,216 | 5.161e+09 bytes/s | 5.139e+09 | 5.369e+09 |
| interop/python-from-gpundarray-throughput | 25,165,824 | 5.151e+09 bytes/s | 5.141e+09 | 5.378e+09 |
| interop/python-from-gpundarray-throughput | 33,554,432 | 5.274e+09 bytes/s | 5.24e+09 | 5.383e+09 |
| interop/python-to-cpundarray-fortran-throughput | 1,048,576 | 3.76e+10 bytes/s | 3.774e+10 | 3.833e+10 |
| interop/python-to-cpundarray-fortran-throughput | 4,194,304 | 3.106e+10 bytes/s | 3.11e+10 | 3.212e+10 |
| interop/python-to-cpundarray-fortran-throughput | 16,777,216 | 1.979e+10 bytes/s | 1.98e+10 | 2.002e+10 |
| interop/python-to-cpundarray-throughput | 1,048,576 | 3.754e+10 bytes/s | 3.743e+10 | 3.815e+10 |
| interop/python-to-cpundarray-throughput | 4,194,304 | 3.073e+10 bytes/s | 3.06e+10 | 3.153e+10 |
| interop/python-to-cpundarray-throughput | 16,777,216 | 1.979e+10 bytes/s | 1.977e+10 | 2.004e+10 |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.812e+08 bytes/s | 8.672e+08 | 9.084e+08 |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 1.094e+09 bytes/s | 1.075e+09 | 1.299e+09 |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.319e+09 bytes/s | 1.3e+09 | 1.34e+09 |
| interop/python-to-gpundarray-throughput | 1,048,576 | 3.746e+09 bytes/s | 4.383e+09 | 9.081e+09 |
| interop/python-to-gpundarray-throughput | 4,194,304 | 1.042e+10 bytes/s | 9.001e+09 | 1.083e+10 |
| interop/python-to-gpundarray-throughput | 16,777,216 | 9.708e+09 bytes/s | 8.47e+09 | 9.936e+09 |
| interop/webassembly-view-copy-throughput | 1,048,576 | 38.29 GB/s | 38.28 | 39.09 |
| interop/webassembly-view-copy-throughput | 4,194,304 | 31.2 GB/s | 31.06 | 32.47 |
| interop/webassembly-view-copy-throughput | 16,777,216 | 20 GB/s | 19.92 | 20.26 |
| math/mat4-mul-throughput | 10,000 | 2.393e+06 operations/s | 2.386e+06 | 2.409e+06 |
| math/mat4-mul-throughput | 100,000 | 2.392e+06 operations/s | 2.391e+06 | 2.412e+06 |
| math/mat4-mul-throughput | 500,000 | 2.388e+06 operations/s | 2.387e+06 | 2.406e+06 |
| math/mat4d-mul-throughput | 250,000 | 1.32e+08 operations/s | 1.079e+08 | 1.333e+08 |
| math/mat4d-mul-throughput | 1,000,000 | 1.302e+08 operations/s | 1.096e+08 | 1.333e+08 |
| math/mat4d-mul-throughput | 4,000,000 | 1.318e+08 operations/s | 1.148e+08 | 1.34e+08 |
| math/mat4f-mul-throughput | 250,000 | 1.856e+08 operations/s | 1.852e+08 | 1.863e+08 |
| math/mat4f-mul-throughput | 1,000,000 | 1.858e+08 operations/s | 1.851e+08 | 1.867e+08 |
| math/mat4f-mul-throughput | 4,000,000 | 1.861e+08 operations/s | 1.853e+08 | 1.869e+08 |
| math/transform-set-position-update-all-throughput | 8,192 | 3.967e+07 transforms/s | 3.949e+07 | 4.04e+07 |
| math/transform-set-position-update-all-throughput | 32,768 | 3.906e+07 transforms/s | 3.877e+07 | 3.97e+07 |
| math/transform-set-position-update-all-throughput | 65,536 | 3.61e+07 transforms/s | 3.626e+07 | 3.758e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.319e+07 instances/s | 6.289e+07 | 6.423e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.392e+07 instances/s | 6.379e+07 | 6.523e+07 |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.398e+07 instances/s | 9.378e+07 | 9.566e+07 |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.429e+08 cells/s | 3.365e+08 | 3.743e+08 |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.153e+08 cells/s | 4.793e+08 | 5.458e+08 |
| objects/latticespace-set-data-upload-throughput | 524,288 | 6.028e+08 cells/s | 5.603e+08 | 6.465e+08 |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.343e+07 nodes/s | 7.031e+07 | 7.718e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.439e+07 nodes/s | 8.351e+07 | 8.732e+07 |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.079e+08 nodes/s | 1.059e+08 | 1.136e+08 |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.464e+08 points/s | 2.449e+08 | 2.523e+08 |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.586e+08 points/s | 2.551e+08 | 2.643e+08 |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.832e+08 points/s | 3.842e+08 | 3.967e+08 |
| objects/scene-get-bounds-throughput | 8,192 | 6.817e+07 objects/s | 6.879e+07 | 7.31e+07 |
| objects/scene-get-bounds-throughput | 65,536 | 6.854e+07 objects/s | 6.489e+07 | 6.959e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 6.099e+07 splats/s | 6.038e+07 | 6.264e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.317e+07 splats/s | 6e+07 | 6.485e+07 |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.497e+07 splats/s | 9.414e+07 | 9.626e+07 |
| render/renderer-antialias-render-frame | 1,280 | 0.1006 ms/frame | 0.1031 | 0.1128 |
| render/renderer-antialias-render-frame | 2,400 | 0.3569 ms/frame | 0.3575 | 0.3594 |
| render/renderer-antialias-render-frame | 3,200 | 0.6551 ms/frame | 0.6609 | 0.6761 |
| render/renderer-data-material-render-frame | 262,144 | 0.1092 ms/frame | 0.1095 | 0.1109 |
| render/renderer-data-material-render-frame | 2,097,152 | 0.5716 ms/frame | 0.5718 | 0.5756 |
| render/renderer-data-material-render-frame | 8,388,608 | 2.314 ms/frame | 2.316 | 2.418 |
| render/renderer-directional-shadows-render-frame | 8 | 0.09954 ms/frame | 0.1024 | 0.1303 |
| render/renderer-directional-shadows-render-frame | 128 | 0.1068 ms/frame | 0.1052 | 0.1104 |
| render/renderer-directional-shadows-render-frame | 512 | 0.3065 ms/frame | 0.307 | 0.3168 |
| render/renderer-frustum-culling-render-frame | 128 | 0.06537 ms/frame | 0.06609 | 0.07137 |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.1298 ms/frame | 0.1299 | 0.1397 |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.4654 ms/frame | 0.4611 | 0.4907 |
| render/renderer-glyphfield-render-frame | 16,384 | 0.386 ms/frame | 0.4034 | 0.4425 |
| render/renderer-glyphfield-render-frame | 131,072 | 3.256 ms/frame | 3.21 | 3.457 |
| render/renderer-glyphfield-render-frame | 524,288 | 12.87 ms/frame | 12.73 | 13.84 |
| render/renderer-latticespace-render-frame | 32,768 | 0.2519 ms/frame | 0.2545 | 0.27 |
| render/renderer-latticespace-render-frame | 262,144 | 1.3 ms/frame | 1.3 | 1.314 |
| render/renderer-latticespace-render-frame | 1,000,000 | 4.581 ms/frame | 4.571 | 4.699 |
| render/renderer-many-meshes-render-frame | 64 | 0.06721 ms/frame | 0.06744 | 0.07253 |
| render/renderer-many-meshes-render-frame | 1,024 | 0.08974 ms/frame | 0.08854 | 0.09253 |
| render/renderer-many-meshes-render-frame | 4,096 | 0.2744 ms/frame | 0.2813 | 0.3137 |
| render/renderer-many-pointclouds-render-frame | 16 | 0.08469 ms/frame | 0.08482 | 0.09203 |
| render/renderer-many-pointclouds-render-frame | 256 | 0.3802 ms/frame | 0.3856 | 0.411 |
| render/renderer-many-pointclouds-render-frame | 1,024 | 1.326 ms/frame | 1.334 | 1.377 |
| render/renderer-mesh-render-frame | 262,144 | 0.1098 ms/frame | 0.135 | 0.3 |
| render/renderer-mesh-render-frame | 2,097,152 | 0.5734 ms/frame | 0.5738 | 0.5788 |
| render/renderer-mesh-render-frame | 8,388,608 | 2.306 ms/frame | 2.306 | 2.323 |
| render/renderer-mixed-materials-render-frame | 64 | 0.08036 ms/frame | 0.08212 | 0.09858 |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.09368 ms/frame | 0.09453 | 0.09837 |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.2779 ms/frame | 0.2783 | 0.2902 |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.5035 ms/frame | 0.5026 | 0.5049 |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 1.91 ms/frame | 1.909 | 1.943 |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 8.997 ms/frame | 9.012 | 9.138 |
| render/renderer-nodelink-render-frame | 1,024 | 0.1054 ms/frame | 0.1907 | 0.6182 |
| render/renderer-nodelink-render-frame | 16,384 | 1.303 ms/frame | 1.314 | 1.356 |
| render/renderer-nodelink-render-frame | 65,536 | 4.833 ms/frame | 4.843 | 4.909 |
| render/renderer-occlusion-culling-render-frame | 64 | 0.06977 ms/frame | 0.0733 | 0.08323 |
| render/renderer-occlusion-culling-render-frame | 512 | 0.2701 ms/frame | 0.2719 | 0.2852 |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.074 ms/frame | 1.103 | 1.225 |
| render/renderer-pointcloud-render-frame | 65,536 | 0.105 ms/frame | 0.1056 | 0.1091 |
| render/renderer-pointcloud-render-frame | 262,144 | 0.3548 ms/frame | 0.355 | 0.3566 |
| render/renderer-pointcloud-render-frame | 1,048,576 | 1.369 ms/frame | 1.37 | 1.38 |
| render/renderer-splatfield-render-frame | 65,536 | 0.2345 ms/frame | 0.2359 | 0.2433 |
| render/renderer-splatfield-render-frame | 262,144 | 0.9943 ms/frame | 0.9959 | 1.015 |
| render/renderer-splatfield-render-frame | 1,048,576 | 1.674 ms/frame | 1.679 | 1.735 |
| render/renderer-transmission-mesh-render-frame | 16 | 0.09975 ms/frame | 0.1032 | 0.1191 |
| render/renderer-transmission-mesh-render-frame | 256 | 0.2171 ms/frame | 0.2175 | 0.2317 |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.5645 ms/frame | 0.5713 | 0.6086 |
| render/renderer-transparent-mesh-render-frame | 64 | 0.09935 ms/frame | 0.09979 | 0.103 |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.5336 ms/frame | 0.5406 | 0.5754 |
| render/renderer-transparent-mesh-render-frame | 4,096 | 1.97 ms/frame | 1.978 | 2.05 |
| scaling/scale-service-percentile-stats-latency | 65,536 | 10.96 ms | 10.75 | 12.84 |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 9.871 ms | 9.922 | 12.04 |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 13.52 ms | 13.53 | 14.32 |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 19.59 ms | 19.73 | 21.62 |

## Measurement quality

Cases are listed when the interquartile range exceeds 10% of the median, the spread of round medians exceeds 10%, the drift within a round exceeds 10%, or more than 10% of the samples are outliers.

- compute/compute-create-pipeline-latency (1): IQR 12.0%, round spread 9.6%, drift 3.8%, 0 outliers
- compute/compute-create-pipeline-latency (8): IQR 12.0%, round spread 3.9%, drift 5.5%, 4 outliers
- compute/compute-create-pipeline-latency (32): IQR 14.9%, round spread 4.7%, drift 5.0%, 0 outliers
- compute/cpundarray-index-get-set-throughput (65,536): IQR 2.1%, round spread 3.1%, drift 0.6%, 2 outliers
- compute/cpundarray-upload-to-gpu-throughput (33,554,432): IQR 10.4%, round spread 12.5%, drift 1.0%, 6 outliers
- compute/gpundarray-readback-to-cpu-throughput (25,165,824): IQR 2.5%, round spread 1.8%, drift 4.4%, 2 outliers
- compute/kernels-add-f32-throughput (65,536): IQR 2.6%, round spread 8.3%, drift 15.9%, 4 outliers
- compute/kernels-argmax-f32-throughput (65,536): IQR 4.0%, round spread 2.3%, drift 3.3%, 4 outliers
- compute/kernels-argmin-f32-throughput (65,536): IQR 1.1%, round spread 1.3%, drift 3.3%, 5 outliers
- compute/kernels-argmin-f32-throughput (1,048,576): IQR 2.3%, round spread 1.3%, drift 3.1%, 2 outliers
- compute/kernels-argmin-f32-throughput (8,388,608): IQR 0.3%, round spread 1.2%, drift 1.5%, 4 outliers
- compute/kernels-axpy-f32-throughput (1,048,576): IQR 2.2%, round spread 0.2%, drift 5.1%, 3 outliers
- compute/kernels-axpy-f32-throughput (8,388,608): IQR 0.3%, round spread 0.5%, drift 0.7%, 2 outliers
- compute/kernels-dot-f32-throughput (65,536): IQR 5.5%, round spread 10.2%, drift 16.2%, 2 outliers
- compute/kernels-histogram-u32-throughput (1,048,576): IQR 6.6%, round spread 6.5%, drift 16.9%, 1 outlier
- compute/kernels-histogram-u32-throughput (16,777,216): IQR 1.1%, round spread 0.8%, drift 1.2%, 6 outliers
- compute/kernels-lu-factor-c64-n-throughput (1,024): IQR 4.9%, round spread 9.7%, drift 7.5%, 4 outliers
- compute/kernels-lu-factor-f32-n-throughput (160): IQR 0.1%, round spread 0.1%, drift 0.3%, 3 outliers
- compute/kernels-lu-factor-f32-n-throughput (512): IQR 1.1%, round spread 3.7%, drift 3.3%, 5 outliers
- compute/kernels-lu-solve-c64-batch-throughput (8): IQR 0.5%, round spread 0.4%, drift 0.4%, 2 outliers
- compute/kernels-lu-solve-c64-batch-throughput (32): IQR 0.2%, round spread 0.1%, drift 0.2%, 2 outliers
- compute/kernels-lu-solve-c64-batch-throughput (64): IQR 0.8%, round spread 1.1%, drift 0.3%, 5 outliers
- compute/kernels-lu-solve-c64-n-throughput (32): IQR 4.6%, round spread 2.2%, drift 1.7%, 2 outliers
- compute/kernels-lu-solve-c64-n-throughput (64): IQR 1.1%, round spread 1.0%, drift 1.0%, 3 outliers
- compute/kernels-lu-solve-c64-n-throughput (128): IQR 0.4%, round spread 0.2%, drift 0.4%, 2 outliers
- compute/kernels-lu-solve-f32-batch-throughput (2): IQR 0.6%, round spread 0.6%, drift 0.6%, 5 outliers
- compute/kernels-lu-solve-f32-batch-throughput (8): IQR 0.4%, round spread 0.3%, drift 0.3%, 4 outliers
- compute/kernels-lu-solve-f32-batch-throughput (16): IQR 0.2%, round spread 0.1%, drift 0.1%, 2 outliers
- compute/kernels-lu-solve-f32-n-throughput (64): IQR 0.3%, round spread 0.4%, drift 0.3%, 4 outliers
- compute/kernels-matmul-c64-throughput (128): IQR 1.3%, round spread 0.7%, drift 3.0%, 4 outliers
- compute/kernels-matmul-c64-throughput (256): IQR 5.1%, round spread 4.8%, drift 1.3%, 3 outliers
- compute/kernels-matmul-f32-throughput (128): IQR 8.9%, round spread 5.5%, drift 12.1%, 5 outliers
- compute/kernels-matmul-f32-throughput (256): IQR 12.8%, round spread 5.2%, drift 14.6%, 0 outliers
- compute/kernels-matmul-f32-throughput (1,024): IQR 1.0%, round spread 1.0%, drift 1.6%, 2 outliers
- compute/kernels-matmul-f32-throughput (2,048): IQR 1.5%, round spread 1.0%, drift 5.4%, 2 outliers
- compute/kernels-matmul-u32-throughput (128): IQR 2.2%, round spread 1.4%, drift 2.4%, 2 outliers
- compute/kernels-matmul-u32-throughput (256): IQR 2.8%, round spread 3.1%, drift 3.8%, 2 outliers
- compute/kernels-scale-extract-f32-throughput (1,048,576): IQR 27.1%, round spread 29.3%, drift 0.9%, 8 outliers
- compute/kernels-scale-histogram-f32-throughput (1,048,576): IQR 10.8%, round spread 6.3%, drift 2.8%, 0 outliers
- compute/kernels-scale-histogram-f32-throughput (8,388,608): IQR 0.3%, round spread 0.2%, drift 0.2%, 4 outliers
- compute/kernels-scale-remap-f32-throughput (8,388,608): IQR 0.6%, round spread 0.3%, drift 1.4%, 2 outliers
- compute/kernels-scan-exclusive-u32-throughput (65,536): IQR 3.5%, round spread 2.8%, drift 8.5%, 3 outliers
- compute/kernels-scan-exclusive-u32-throughput (8,388,608): IQR 0.7%, round spread 0.6%, drift 0.3%, 2 outliers
- compute/kernels-sort-u32-throughput (16,384): IQR 11.1%, round spread 3.3%, drift 11.2%, 0 outliers
- compute/kernels-sum-f32-throughput (65,536): IQR 71.5%, round spread 40.8%, drift 119.2%, 0 outliers
- compute/kernels-sum-f32-throughput (8,388,608): IQR 0.4%, round spread 0.1%, drift 0.6%, 5 outliers
- compute/kernels-sum-f32-throughput (16,777,216): IQR 0.6%, round spread 0.4%, drift 1.0%, 5 outliers
- compute/ndarray-cast-gpu-u8-f32-throughput (1,048,576): IQR 69.6%, round spread 5.9%, drift 80.3%, 0 outliers
- compute/ndarray-contiguous-cpu-broadcast-f32-throughput (256): IQR 0.7%, round spread 1.3%, drift 2.4%, 2 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (256): IQR 10.6%, round spread 1.6%, drift 14.2%, 4 outliers
- compute/ndarray-contiguous-gpu-f32-throughput (1,024): IQR 2.5%, round spread 3.5%, drift 7.5%, 6 outliers
- compute/ndarray-max-gpu-u16-throughput (64): IQR 3.1%, round spread 2.8%, drift 16.6%, 3 outliers
- compute/ndarray-max-gpu-u16-throughput (256): IQR 1.1%, round spread 1.7%, drift 0.7%, 7 outliers
- compute/ndarray-normalize-gpu-f32-throughput (256): IQR 8.1%, round spread 3.4%, drift 32.8%, 3 outliers
- compute/ndarray-normalize-gpu-f32-throughput (1,024): IQR 2.5%, round spread 4.4%, drift 3.8%, 2 outliers
- compute/ndarray-normalize-gpu-minmax-f32-throughput (256): IQR 7.8%, round spread 7.2%, drift 26.7%, 1 outlier
- compute/ndarray-normalize-gpu-minmax-f32-throughput (1,024): IQR 1.2%, round spread 0.8%, drift 6.5%, 4 outliers
- compute/ndarray-normalize-gpu-minmax-u16-throughput (64): IQR 3.6%, round spread 2.8%, drift 1.5%, 3 outliers
- compute/ndarray-resize-cpu-cubic-antialias-f32-throughput (64): IQR 30.7%, round spread 31.2%, drift 0.9%, 6 outliers
- compute/ndarray-resize-cpu-cubic-antialias-f32-throughput (128): IQR 27.8%, round spread 30.3%, drift 2.0%, 6 outliers
- compute/ndarray-resize-cpu-cubic-antialias-f32-throughput (256): IQR 31.0%, round spread 31.6%, drift 0.9%, 7 outliers
- compute/ndarray-resize-cpu-linear-f32-throughput (128): IQR 9.8%, round spread 10.7%, drift 1.1%, 6 outliers
- compute/ndarray-resize-cpu-linear-f32-throughput (256): IQR 9.6%, round spread 10.0%, drift 0.3%, 6 outliers
- compute/ndarray-resize-cpu-linear-f32-throughput (512): IQR 9.3%, round spread 9.6%, drift 0.7%, 6 outliers
- compute/ndarray-resize-cpu-tricubic-f32-throughput (16): IQR 22.4%, round spread 22.7%, drift 0.8%, 6 outliers
- compute/ndarray-resize-cpu-tricubic-f32-throughput (32): IQR 22.9%, round spread 23.3%, drift 0.3%, 6 outliers
- compute/ndarray-resize-cpu-tricubic-f32-throughput (64): IQR 23.4%, round spread 23.4%, drift 0.7%, 6 outliers
- compute/ndarray-resize-cpu-trilinear-f32-throughput (16): IQR 14.7%, round spread 15.1%, drift 1.8%, 6 outliers
- compute/ndarray-resize-cpu-trilinear-f32-throughput (32): IQR 16.6%, round spread 16.8%, drift 0.9%, 6 outliers
- compute/ndarray-resize-cpu-trilinear-f32-throughput (64): IQR 16.1%, round spread 16.6%, drift 1.0%, 6 outliers
- compute/ndarray-resize-gpu-cubic-antialias-f32-throughput (128): IQR 5.8%, round spread 8.1%, drift 34.6%, 3 outliers
- compute/ndarray-resize-gpu-linear-f32-throughput (256): IQR 16.5%, round spread 84.8%, drift 57.3%, 4 outliers
- compute/ndarray-resize-gpu-tricubic-f32-throughput (32): IQR 25.2%, round spread 31.6%, drift 18.6%, 6 outliers
- compute/ndarray-resize-gpu-tricubic-f32-throughput (64): IQR 0.7%, round spread 1.0%, drift 1.5%, 3 outliers
- compute/ndarray-resize-gpu-trilinear-f32-throughput (32): IQR 40.9%, round spread 35.3%, drift 61.2%, 0 outliers
- compute/ndarray-resize-gpu-trilinear-f32-throughput (64): IQR 1.6%, round spread 4.7%, drift 5.6%, 3 outliers
- compute/ndarray-sum-gpu-f32-throughput (256): IQR 220.6%, round spread 212.2%, drift 312.2%, 3 outliers
- compute/ndarray-sum-gpu-f32-throughput (1,024): IQR 2.1%, round spread 0.8%, drift 2.2%, 3 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (256): IQR 2.4%, round spread 2.1%, drift 0.7%, 4 outliers
- compute/ndarray-sum-gpu-outer-f32-throughput (1,024): IQR 1.6%, round spread 1.2%, drift 2.7%, 3 outliers
- compute/ndarray-var-cpu-f32-throughput (4,096): IQR 1.4%, round spread 3.0%, drift 10.0%, 2 outliers
- compute/ndarray-var-gpu-f32-throughput (256): IQR 65.3%, round spread 66.4%, drift 181.3%, 6 outliers
- compute/readbackring-read-throughput (262,144): IQR 39.3%, round spread 28.0%, drift 36.9%, 0 outliers
- compute/readbackring-read-throughput (1,048,576): IQR 16.3%, round spread 9.0%, drift 35.5%, 0 outliers
- compute/readbackring-read-throughput (8,388,608): IQR 4.4%, round spread 4.9%, drift 17.4%, 2 outliers
- gltf/accessors-read-interleaved-vec3-throughput (262,144): IQR 1.0%, round spread 0.5%, drift 0.8%, 2 outliers
- gltf/accessors-read-interleaved-vec3-throughput (4,194,304): IQR 7.0%, round spread 6.3%, drift 13.7%, 0 outliers
- interact/renderer-pointcloud-pick-latency (65,536): IQR 29.6%, round spread 34.5%, drift 7.1%, 0 outliers
- interop/python-copyinto-gpundarray-view-throughput (4,194,304): IQR 23.2%, round spread 23.9%, drift 0.9%, 6 outliers
- interop/python-copyinto-gpundarray-view-throughput (16,777,216): IQR 27.7%, round spread 28.9%, drift 2.5%, 2 outliers
- interop/python-from-cpundarray-throughput (1,048,576): IQR 1.8%, round spread 2.4%, drift 1.6%, 4 outliers
- interop/python-from-cpundarray-throughput (16,777,216): IQR 1.9%, round spread 1.5%, drift 1.8%, 2 outliers
- interop/python-to-gpundarray-strided-throughput (4,194,304): IQR 12.7%, round spread 5.3%, drift 14.2%, 0 outliers
- interop/python-to-gpundarray-strided-throughput (16,777,216): IQR 3.4%, round spread 3.1%, drift 2.7%, 2 outliers
- interop/python-to-gpundarray-throughput (1,048,576): IQR 13.1%, round spread 12.3%, drift 153.3%, 2 outliers
- interop/python-to-gpundarray-throughput (4,194,304): IQR 45.9%, round spread 47.1%, drift 2.8%, 6 outliers
- interop/python-to-gpundarray-throughput (16,777,216): IQR 41.5%, round spread 42.1%, drift 2.2%, 6 outliers
- math/mat4d-mul-throughput (250,000): IQR 55.6%, round spread 55.7%, drift 0.2%, 6 outliers
- math/mat4d-mul-throughput (1,000,000): IQR 50.4%, round spread 50.4%, drift 5.6%, 6 outliers
- math/mat4d-mul-throughput (4,000,000): IQR 40.3%, round spread 40.5%, drift 1.5%, 6 outliers
- math/mat4f-mul-throughput (250,000): IQR 0.5%, round spread 0.5%, drift 1.5%, 2 outliers
- objects/latticespace-set-data-upload-throughput (16,384): IQR 16.4%, round spread 6.4%, drift 15.0%, 0 outliers
- objects/latticespace-set-data-upload-throughput (131,072): IQR 22.4%, round spread 11.8%, drift 23.3%, 1 outlier
- objects/latticespace-set-data-upload-throughput (524,288): IQR 30.4%, round spread 5.2%, drift 8.1%, 0 outliers
- objects/nodelink-update-node-positions-upload-throughput (16,384): IQR 6.1%, round spread 4.4%, drift 3.6%, 3 outliers
- objects/pointcloud-set-data-upload-throughput (131,072): IQR 3.6%, round spread 4.4%, drift 3.2%, 2 outliers
- objects/scene-get-bounds-throughput (65,536): IQR 17.6%, round spread 17.9%, drift 2.6%, 6 outliers
- objects/splatfield-refresh-wasm-upload-throughput (131,072): IQR 7.0%, round spread 3.7%, drift 26.1%, 4 outliers
- render/renderer-antialias-render-frame (1,280): IQR 5.4%, round spread 2.6%, drift 6.6%, 2 outliers
- render/renderer-directional-shadows-render-frame (8): IQR 9.8%, round spread 4.8%, drift 29.6%, 2 outliers
- render/renderer-frustum-culling-render-frame (128): IQR 6.7%, round spread 13.5%, drift 10.7%, 0 outliers
- render/renderer-frustum-culling-render-frame (8,192): IQR 8.6%, round spread 10.8%, drift 1.7%, 0 outliers
- render/renderer-glyphfield-render-frame (16,384): IQR 14.0%, round spread 14.5%, drift 0.4%, 6 outliers
- render/renderer-glyphfield-render-frame (131,072): IQR 13.4%, round spread 15.0%, drift 1.7%, 0 outliers
- render/renderer-glyphfield-render-frame (524,288): IQR 15.6%, round spread 16.8%, drift 0.5%, 0 outliers
- render/renderer-many-pointclouds-render-frame (1,024): IQR 1.4%, round spread 0.7%, drift 0.5%, 2 outliers
- render/renderer-mesh-render-frame (262,144): IQR 6.3%, round spread 2.1%, drift 26.3%, 4 outliers
- render/renderer-nodelink-render-frame (1,024): IQR 67.4%, round spread 90.0%, drift 208.5%, 7 outliers
- render/renderer-occlusion-culling-render-frame (2,048): IQR 3.6%, round spread 4.9%, drift 8.6%, 2 outliers
- render/renderer-splatfield-render-frame (1,048,576): IQR 1.0%, round spread 0.1%, drift 3.8%, 2 outliers
- render/renderer-transmission-mesh-render-frame (16): IQR 7.3%, round spread 3.2%, drift 11.4%, 1 outlier
- render/renderer-transmission-mesh-render-frame (1,024): IQR 1.7%, round spread 0.2%, drift 6.9%, 3 outliers
- scaling/scale-service-percentile-stats-latency (65,536): IQR 18.3%, round spread 16.6%, drift 13.1%, 0 outliers
- scaling/scale-service-percentile-stats-latency (1,048,576): IQR 18.1%, round spread 24.7%, drift 12.3%, 0 outliers

## GPU timing

| Benchmark | Size | Wall median | GPU median | GPU ÷ wall | GPU IQR |
|---|---:|---:|---:|---:|---:|
| compute/compute-dispatch-batch-throughput | 16 | 3.032e+05 dispatches/s | 3.172e+05 dispatches/s | 1.05 | 6.3% |
| compute/compute-dispatch-batch-throughput | 256 | 1.096e+06 dispatches/s | 1.111e+06 dispatches/s | 1.01 | 1.8% |
| compute/compute-dispatch-batch-throughput | 2,048 | 1.113e+06 dispatches/s | 1.133e+06 dispatches/s | 1.02 | 1.2% |
| compute/kernels-add-f32-throughput | 65,536 | 17.38 GB/s | 18.04 GB/s | 1.04 | 3.8% |
| compute/kernels-add-f32-throughput | 1,048,576 | 267.7 GB/s | 274.8 GB/s | 1.03 | 5.9% |
| compute/kernels-add-f32-throughput | 8,388,608 | 242.8 GB/s | 247.2 GB/s | 1.02 | 0.2% |
| compute/kernels-add-f32-throughput | 16,777,216 | 245.7 GB/s | 250.3 GB/s | 1.02 | 0.3% |
| compute/kernels-argmax-f32-throughput | 65,536 | 1.157e+09 elements/s | 1.207e+09 elements/s | 1.04 | 3.0% |
| compute/kernels-argmax-f32-throughput | 1,048,576 | 1.872e+10 elements/s | 1.957e+10 elements/s | 1.05 | 3.6% |
| compute/kernels-argmax-f32-throughput | 8,388,608 | 5.238e+10 elements/s | 5.307e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmax-f32-throughput | 16,777,216 | 5.368e+10 elements/s | 5.406e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-argmin-f32-throughput | 65,536 | 1.181e+09 elements/s | 1.233e+09 elements/s | 1.04 | 1.2% |
| compute/kernels-argmin-f32-throughput | 1,048,576 | 1.898e+10 elements/s | 1.981e+10 elements/s | 1.04 | 2.8% |
| compute/kernels-argmin-f32-throughput | 8,388,608 | 5.242e+10 elements/s | 5.299e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-argmin-f32-throughput | 16,777,216 | 5.369e+10 elements/s | 5.4e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-axpy-f32-throughput | 65,536 | 16.28 GB/s | 16.92 GB/s | 1.04 | 2.5% |
| compute/kernels-axpy-f32-throughput | 1,048,576 | 243.8 GB/s | 255.1 GB/s | 1.05 | 1.4% |
| compute/kernels-axpy-f32-throughput | 8,388,608 | 242.3 GB/s | 247 GB/s | 1.02 | 0.2% |
| compute/kernels-axpy-f32-throughput | 16,777,216 | 245 GB/s | 250 GB/s | 1.02 | 0.3% |
| compute/kernels-compact-f32-throughput | 8,388,608 | 7.973e+09 elements/s | 8.256e+09 elements/s | 1.04 | 0.3% |
| compute/kernels-compact-f32-throughput | 12,582,912 | 8.134e+09 elements/s | 8.33e+09 elements/s | 1.02 | 0.2% |
| compute/kernels-compact-f32-throughput | 16,777,216 | 7.099e+09 elements/s | 7.182e+09 elements/s | 1.01 | 0.7% |
| compute/kernels-compact-u32-throughput | 8,388,608 | 8.033e+09 elements/s | 8.258e+09 elements/s | 1.03 | 0.3% |
| compute/kernels-compact-u32-throughput | 12,582,912 | 8.087e+09 elements/s | 8.317e+09 elements/s | 1.03 | 0.3% |
| compute/kernels-compact-u32-throughput | 16,777,216 | 7.076e+09 elements/s | 7.188e+09 elements/s | 1.02 | 1.7% |
| compute/kernels-dot-f32-throughput | 65,536 | 1.179e+09 elements/s | 1.232e+09 elements/s | 1.05 | 6.1% |
| compute/kernels-dot-f32-throughput | 1,048,576 | 1.902e+10 elements/s | 1.991e+10 elements/s | 1.05 | 5.2% |
| compute/kernels-dot-f32-throughput | 8,388,608 | 2.824e+10 elements/s | 2.857e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-dot-f32-throughput | 16,777,216 | 2.892e+10 elements/s | 2.928e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-histogram-u32-throughput | 65,536 | 1.372e+09 elements/s | 1.434e+09 elements/s | 1.04 | 6.7% |
| compute/kernels-histogram-u32-throughput | 1,048,576 | 2.19e+10 elements/s | 2.273e+10 elements/s | 1.04 | 4.8% |
| compute/kernels-histogram-u32-throughput | 8,388,608 | 5.594e+10 elements/s | 5.67e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-histogram-u32-throughput | 16,777,216 | 6.027e+10 elements/s | 6.053e+10 elements/s | 1 | 0.1% |
| compute/kernels-lu-factor-c64-batch-throughput | 1 | 5.5 GFLOP/s | 5.586 GFLOP/s | 1.02 | 0.8% |
| compute/kernels-lu-factor-c64-batch-throughput | 2 | 10.96 GFLOP/s | 11.11 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-c64-batch-throughput | 4 | 21.66 GFLOP/s | 22.09 GFLOP/s | 1.02 | 0.9% |
| compute/kernels-lu-factor-c64-batch-throughput | 8 | 43.27 GFLOP/s | 43.93 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-c64-batch-throughput | 16 | 86.42 GFLOP/s | 87.69 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-factor-c64-batch-throughput | 32 | 141.3 GFLOP/s | 143.3 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-factor-c64-batch-throughput | 64 | 260.3 GFLOP/s | 264.4 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-c64-batch-throughput | 128 | 382.8 GFLOP/s | 390.9 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-factor-c64-n-throughput | 32 | 3.916 GFLOP/s | 4.176 GFLOP/s | 1.07 | 3.3% |
| compute/kernels-lu-factor-c64-n-throughput | 64 | 13.6 GFLOP/s | 13.71 GFLOP/s | 1.01 | 0.8% |
| compute/kernels-lu-factor-c64-n-throughput | 128 | 21.67 GFLOP/s | 22.02 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-c64-n-throughput | 159 | 20.57 GFLOP/s | 21.02 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-c64-n-throughput | 160 | 70.67 GFLOP/s | 71.6 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-factor-c64-n-throughput | 256 | 134 GFLOP/s | 135.5 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-factor-c64-n-throughput | 512 | 260.6 GFLOP/s | 265.7 GFLOP/s | 1.02 | 0.8% |
| compute/kernels-lu-factor-c64-n-throughput | 1,024 | 367.9 GFLOP/s | 380.9 GFLOP/s | 1.04 | 4.1% |
| compute/kernels-lu-factor-f32-batch-throughput | 1 | 1.703 GFLOP/s | 1.732 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 2 | 3.396 GFLOP/s | 3.449 GFLOP/s | 1.02 | 0.8% |
| compute/kernels-lu-factor-f32-batch-throughput | 4 | 6.766 GFLOP/s | 6.874 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-batch-throughput | 8 | 13.51 GFLOP/s | 13.71 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-factor-f32-batch-throughput | 16 | 26.8 GFLOP/s | 27.31 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-factor-f32-batch-throughput | 32 | 44.53 GFLOP/s | 45.33 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-factor-f32-batch-throughput | 64 | 72.87 GFLOP/s | 74.14 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-batch-throughput | 128 | 122.4 GFLOP/s | 124.3 GFLOP/s | 1.01 | 0.5% |
| compute/kernels-lu-factor-f32-n-throughput | 32 | 0.995 GFLOP/s | 1.026 GFLOP/s | 1.03 | 6.7% |
| compute/kernels-lu-factor-f32-n-throughput | 64 | 3.624 GFLOP/s | 3.65 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-factor-f32-n-throughput | 128 | 6.748 GFLOP/s | 6.867 GFLOP/s | 1.02 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 159 | 7.547 GFLOP/s | 7.631 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-lu-factor-f32-n-throughput | 160 | 19.83 GFLOP/s | 20.08 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-factor-f32-n-throughput | 256 | 37.3 GFLOP/s | 37.76 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-factor-f32-n-throughput | 512 | 70.88 GFLOP/s | 72.08 GFLOP/s | 1.02 | 1.1% |
| compute/kernels-lu-factor-f32-n-throughput | 1,024 | 105.6 GFLOP/s | 109.5 GFLOP/s | 1.04 | 2.7% |
| compute/kernels-lu-solve-c64-batch-throughput | 1 | 0.7872 GFLOP/s | 0.7931 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 2 | 1.567 GFLOP/s | 1.579 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 4 | 3.114 GFLOP/s | 3.142 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 8 | 6.23 GFLOP/s | 6.28 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 16 | 12.49 GFLOP/s | 12.58 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 32 | 24.52 GFLOP/s | 24.66 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 64 | 43.42 GFLOP/s | 43.78 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-batch-throughput | 128 | 69.19 GFLOP/s | 69.72 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-n-throughput | 32 | 0.6511 GFLOP/s | 0.6838 GFLOP/s | 1.05 | 4.9% |
| compute/kernels-lu-solve-c64-n-throughput | 64 | 1.534 GFLOP/s | 1.553 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-n-throughput | 128 | 3.122 GFLOP/s | 3.143 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-n-throughput | 256 | 5.577 GFLOP/s | 5.627 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-c64-n-throughput | 512 | 8.608 GFLOP/s | 8.784 GFLOP/s | 1.02 | 0.2% |
| compute/kernels-lu-solve-c64-n-throughput | 513 | 0.3859 GFLOP/s | 0.3939 GFLOP/s | 1.02 | 0.5% |
| compute/kernels-lu-solve-c64-n-throughput | 1,024 | 0.2755 GFLOP/s | 0.28 GFLOP/s | 1.02 | 0.3% |
| compute/kernels-lu-solve-f32-batch-throughput | 1 | 0.2484 GFLOP/s | 0.2524 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 2 | 0.4945 GFLOP/s | 0.5021 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 4 | 0.9843 GFLOP/s | 0.9992 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 8 | 1.968 GFLOP/s | 1.998 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 16 | 3.937 GFLOP/s | 3.997 GFLOP/s | 1.02 | 0.1% |
| compute/kernels-lu-solve-f32-batch-throughput | 32 | 7.805 GFLOP/s | 7.918 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-solve-f32-batch-throughput | 64 | 15.18 GFLOP/s | 15.39 GFLOP/s | 1.01 | 0.2% |
| compute/kernels-lu-solve-f32-batch-throughput | 128 | 27.43 GFLOP/s | 27.77 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 32 | 0.166 GFLOP/s | 0.171 GFLOP/s | 1.03 | 5.4% |
| compute/kernels-lu-solve-f32-n-throughput | 64 | 0.4723 GFLOP/s | 0.4769 GFLOP/s | 1.01 | 0.4% |
| compute/kernels-lu-solve-f32-n-throughput | 128 | 0.9847 GFLOP/s | 0.9993 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 256 | 1.813 GFLOP/s | 1.836 GFLOP/s | 1.01 | 0.0% |
| compute/kernels-lu-solve-f32-n-throughput | 512 | 2.941 GFLOP/s | 2.976 GFLOP/s | 1.01 | 0.1% |
| compute/kernels-lu-solve-f32-n-throughput | 513 | 0.1187 GFLOP/s | 0.1221 GFLOP/s | 1.03 | 0.4% |
| compute/kernels-lu-solve-f32-n-throughput | 1,024 | 0.1194 GFLOP/s | 0.1226 GFLOP/s | 1.03 | 0.5% |
| compute/kernels-matmul-c64-throughput | 128 | 332.4 GFLOP/s | 348.8 GFLOP/s | 1.05 | 2.0% |
| compute/kernels-matmul-c64-throughput | 256 | 2253 GFLOP/s | 2295 GFLOP/s | 1.02 | 6.3% |
| compute/kernels-matmul-c64-throughput | 512 | 2964 GFLOP/s | 2987 GFLOP/s | 1.01 | 2.2% |
| compute/kernels-matmul-c64-throughput | 1,024 | 3011 GFLOP/s | 3063 GFLOP/s | 1.02 | 3.6% |
| compute/kernels-matmul-c64-throughput | 2,048 | 2948 GFLOP/s | 3023 GFLOP/s | 1.03 | 1.6% |
| compute/kernels-matmul-encoded-f32-throughput | 128 | 451.6 GFLOP/s | 467.6 GFLOP/s | 1.04 | 6.6% |
| compute/kernels-matmul-encoded-f32-throughput | 256 | 1058 GFLOP/s | 1072 GFLOP/s | 1.01 | 0.3% |
| compute/kernels-matmul-encoded-f32-throughput | 512 | 1175 GFLOP/s | 1200 GFLOP/s | 1.02 | 2.2% |
| compute/kernels-matmul-encoded-f32-throughput | 1,024 | 1182 GFLOP/s | 1228 GFLOP/s | 1.04 | 3.0% |
| compute/kernels-matmul-f32-throughput | 128 | 83.52 GFLOP/s | 87.63 GFLOP/s | 1.05 | 9.5% |
| compute/kernels-matmul-f32-throughput | 256 | 664.7 GFLOP/s | 702.3 GFLOP/s | 1.06 | 12.2% |
| compute/kernels-matmul-f32-throughput | 512 | 1156 GFLOP/s | 1172 GFLOP/s | 1.01 | 0.6% |
| compute/kernels-matmul-f32-throughput | 1,024 | 1231 GFLOP/s | 1259 GFLOP/s | 1.02 | 1.2% |
| compute/kernels-matmul-f32-throughput | 2,048 | 1217 GFLOP/s | 1253 GFLOP/s | 1.03 | 1.6% |
| compute/kernels-matmul-f32-throughput | 4,096 | 1177 GFLOP/s | 1200 GFLOP/s | 1.02 | 2.3% |
| compute/kernels-matmul-u32-throughput | 128 | 83.67 Gops/s | 87.82 Gops/s | 1.05 | 2.6% |
| compute/kernels-matmul-u32-throughput | 256 | 684.4 Gops/s | 698.9 Gops/s | 1.02 | 4.1% |
| compute/kernels-matmul-u32-throughput | 512 | 1171 Gops/s | 1190 Gops/s | 1.02 | 0.4% |
| compute/kernels-matmul-u32-throughput | 1,024 | 1253 Gops/s | 1285 Gops/s | 1.03 | 0.8% |
| compute/kernels-matmul-u32-throughput | 2,048 | 1261 Gops/s | 1298 Gops/s | 1.03 | 1.0% |
| compute/kernels-matmul-u32-throughput | 4,096 | 1198 Gops/s | 1220 Gops/s | 1.02 | 2.6% |
| compute/kernels-min-f32-throughput | 65,536 | 1.186e+09 elements/s | 1.237e+09 elements/s | 1.04 | 12.8% |
| compute/kernels-min-f32-throughput | 1,048,576 | 1.862e+10 elements/s | 1.949e+10 elements/s | 1.05 | 3.5% |
| compute/kernels-min-f32-throughput | 8,388,608 | 5.236e+10 elements/s | 5.287e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-min-f32-throughput | 16,777,216 | 5.372e+10 elements/s | 5.417e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-extract-f32-throughput | 65,536 | 1.313e+09 elements/s | 1.377e+09 elements/s | 1.05 | 2.0% |
| compute/kernels-scale-extract-f32-throughput | 1,048,576 | 1.654e+10 elements/s | 1.68e+10 elements/s | 1.02 | 31.5% |
| compute/kernels-scale-extract-f32-throughput | 8,388,608 | 1.017e+10 elements/s | 1.04e+10 elements/s | 1.02 | 0.2% |
| compute/kernels-scale-histogram-f32-throughput | 65,536 | 1.302e+09 elements/s | 1.37e+09 elements/s | 1.05 | 5.9% |
| compute/kernels-scale-histogram-f32-throughput | 1,048,576 | 2.009e+10 elements/s | 2.104e+10 elements/s | 1.05 | 10.4% |
| compute/kernels-scale-histogram-f32-throughput | 8,388,608 | 5.522e+10 elements/s | 5.593e+10 elements/s | 1.01 | 0.2% |
| compute/kernels-scale-histogram-f32-throughput | 16,777,216 | 5.897e+10 elements/s | 5.978e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scale-remap-f32-throughput | 65,536 | 1.323e+09 elements/s | 1.388e+09 elements/s | 1.05 | 2.1% |
| compute/kernels-scale-remap-f32-throughput | 1,048,576 | 2.044e+10 elements/s | 2.155e+10 elements/s | 1.05 | 4.3% |
| compute/kernels-scale-remap-f32-throughput | 8,388,608 | 2.95e+10 elements/s | 2.999e+10 elements/s | 1.02 | 0.1% |
| compute/kernels-scale-remap-f32-throughput | 16,777,216 | 3.031e+10 elements/s | 3.062e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scan-exclusive-u32-throughput | 65,536 | 1.162e+09 elements/s | 1.212e+09 elements/s | 1.04 | 3.7% |
| compute/kernels-scan-exclusive-u32-throughput | 1,048,576 | 1.874e+10 elements/s | 1.946e+10 elements/s | 1.04 | 3.8% |
| compute/kernels-scan-exclusive-u32-throughput | 8,388,608 | 1.52e+10 elements/s | 1.53e+10 elements/s | 1.01 | 0.1% |
| compute/kernels-scan-exclusive-u32-throughput | 16,777,216 | 1.525e+10 elements/s | 1.551e+10 elements/s | 1.02 | 0.2% |
| compute/kernels-sort-pairs-u32-throughput | 16,384 | 1.168e+08 elements/s | 1.209e+08 elements/s | 1.04 | 3.9% |
| compute/kernels-sort-pairs-u32-throughput | 262,144 | 4.446e+08 elements/s | 4.478e+08 elements/s | 1.01 | 4.7% |
| compute/kernels-sort-pairs-u32-throughput | 2,097,152 | 5.804e+08 elements/s | 5.955e+08 elements/s | 1.03 | 2.3% |
| compute/kernels-sort-pairs-u32-throughput | 16,777,216 | 4.706e+08 elements/s | 4.853e+08 elements/s | 1.03 | 3.8% |
| compute/kernels-sort-u32-throughput | 16,384 | 1.146e+08 keys/s | 1.191e+08 keys/s | 1.04 | 12.3% |
| compute/kernels-sort-u32-throughput | 262,144 | 6.419e+08 keys/s | 6.538e+08 keys/s | 1.02 | 0.2% |
| compute/kernels-sort-u32-throughput | 2,097,152 | 9.216e+08 keys/s | 9.406e+08 keys/s | 1.02 | 0.5% |
| compute/kernels-sort-u32-throughput | 16,777,216 | 8.081e+08 keys/s | 8.256e+08 keys/s | 1.02 | 1.8% |
| compute/kernels-sum-f32-throughput | 65,536 | 9.37e+08 elements/s | 1.023e+09 elements/s | 1.09 | 81.8% |
| compute/kernels-sum-f32-throughput | 1,048,576 | 1.87e+10 elements/s | 1.95e+10 elements/s | 1.04 | 2.0% |
| compute/kernels-sum-f32-throughput | 8,388,608 | 4.735e+10 elements/s | 4.75e+10 elements/s | 1 | 0.1% |
| compute/kernels-sum-f32-throughput | 16,777,216 | 4.844e+10 elements/s | 4.878e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 1,048,576 | 1.364e+10 elements/s | 1.384e+10 elements/s | 1.01 | 83.1% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 8,388,608 | 3.824e+10 elements/s | 3.898e+10 elements/s | 1.02 | 1.5% |
| compute/ndarray-cast-gpu-u8-f32-throughput | 16,777,216 | 3.987e+10 elements/s | 4.029e+10 elements/s | 1.01 | 0.2% |
| compute/ndarray-contiguous-gpu-f32-throughput | 256 | 1.29e+09 elements/s | 1.35e+09 elements/s | 1.05 | 11.8% |
| compute/ndarray-contiguous-gpu-f32-throughput | 1,024 | 1.8e+10 elements/s | 1.83e+10 elements/s | 1.02 | 2.5% |
| compute/ndarray-contiguous-gpu-f32-throughput | 2,048 | 1.468e+10 elements/s | 1.488e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-max-gpu-u16-throughput | 64 | 4.659e+09 elements/s | 4.863e+09 elements/s | 1.04 | 2.2% |
| compute/ndarray-max-gpu-u16-throughput | 128 | 3.639e+10 elements/s | 3.784e+10 elements/s | 1.04 | 4.2% |
| compute/ndarray-max-gpu-u16-throughput | 256 | 9.021e+10 elements/s | 9.133e+10 elements/s | 1.01 | 0.8% |
| compute/ndarray-normalize-gpu-f32-throughput | 256 | 1.277e+09 elements/s | 1.35e+09 elements/s | 1.06 | 4.7% |
| compute/ndarray-normalize-gpu-f32-throughput | 1,024 | 1.125e+10 elements/s | 1.171e+10 elements/s | 1.04 | 2.5% |
| compute/ndarray-normalize-gpu-f32-throughput | 4,096 | 2.807e+10 elements/s | 2.838e+10 elements/s | 1.01 | 1.1% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 256 | 9.683e+08 elements/s | 1.002e+09 elements/s | 1.03 | 5.6% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 1,024 | 1.46e+10 elements/s | 1.473e+10 elements/s | 1.01 | 0.8% |
| compute/ndarray-normalize-gpu-minmax-f32-throughput | 4,096 | 1.791e+10 elements/s | 1.828e+10 elements/s | 1.02 | 0.6% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 64 | 3.181e+09 elements/s | 3.369e+09 elements/s | 1.06 | 2.7% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 128 | 1.91e+10 elements/s | 1.936e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-minmax-u16-throughput | 256 | 2.232e+10 elements/s | 2.26e+10 elements/s | 1.01 | 0.6% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 256 | 4.627e+08 elements/s | 4.688e+08 elements/s | 1.01 | 0.3% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 1,024 | 8.016e+09 elements/s | 8.125e+09 elements/s | 1.01 | 0.1% |
| compute/ndarray-normalize-gpu-zscore-f32-throughput | 4,096 | 1.119e+10 elements/s | 1.135e+10 elements/s | 1.01 | 0.3% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 128 | 1.989e+09 elements/s | 2.134e+09 elements/s | 1.07 | 3.4% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 256 | 4.781e+09 elements/s | 5.006e+09 elements/s | 1.05 | 3.1% |
| compute/ndarray-resize-gpu-cubic-antialias-f32-throughput | 512 | 1.041e+10 elements/s | 1.093e+10 elements/s | 1.05 | 1.0% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 256 | 1.99e+09 elements/s | 2.065e+09 elements/s | 1.04 | 20.5% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 512 | 1.009e+10 elements/s | 1.048e+10 elements/s | 1.04 | 4.8% |
| compute/ndarray-resize-gpu-linear-f32-throughput | 1,024 | 1.604e+10 elements/s | 1.627e+10 elements/s | 1.01 | 0.7% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 32 | 3.844e+09 elements/s | 4.2e+09 elements/s | 1.09 | 30.8% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 64 | 1.133e+10 elements/s | 1.146e+10 elements/s | 1.01 | 1.1% |
| compute/ndarray-resize-gpu-tricubic-f32-throughput | 128 | 1.155e+10 elements/s | 1.17e+10 elements/s | 1.01 | 1.1% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 32 | 4.17e+09 elements/s | 4.515e+09 elements/s | 1.08 | 45.2% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 64 | 1.251e+10 elements/s | 1.27e+10 elements/s | 1.02 | 1.5% |
| compute/ndarray-resize-gpu-trilinear-f32-throughput | 128 | 1.305e+10 elements/s | 1.324e+10 elements/s | 1.01 | 1.5% |
| compute/ndarray-sum-gpu-f32-throughput | 256 | 2.934e+08 elements/s | 3.036e+08 elements/s | 1.03 | 216.7% |
| compute/ndarray-sum-gpu-f32-throughput | 1,024 | 2.133e+10 elements/s | 2.226e+10 elements/s | 1.04 | 3.9% |
| compute/ndarray-sum-gpu-f32-throughput | 4,096 | 5.672e+10 elements/s | 5.741e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 256 | 9.69e+08 elements/s | 9.802e+08 elements/s | 1.01 | 2.2% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 1,024 | 1.959e+10 elements/s | 2.003e+10 elements/s | 1.02 | 1.5% |
| compute/ndarray-sum-gpu-outer-f32-throughput | 4,096 | 5.675e+10 elements/s | 5.746e+10 elements/s | 1.01 | 0.1% |
| compute/ndarray-var-gpu-f32-throughput | 256 | 5.459e+08 elements/s | 5.914e+08 elements/s | 1.08 | 67.5% |
| compute/ndarray-var-gpu-f32-throughput | 1,024 | 1.411e+10 elements/s | 1.428e+10 elements/s | 1.01 | 7.5% |
| compute/ndarray-var-gpu-f32-throughput | 4,096 | 2.806e+10 elements/s | 2.848e+10 elements/s | 1.01 | 0.4% |
| compute/storagebuffer-write-throughput | 65,536 | 3.243e+09 bytes/s | 3.279e+09 bytes/s | 1.01 | 2.5% |
| compute/storagebuffer-write-throughput | 1,048,576 | 4.062e+09 bytes/s | 4.129e+09 bytes/s | 1.02 | 3.6% |
| compute/storagebuffer-write-throughput | 8,388,608 | 6.064e+09 bytes/s | 6.195e+09 bytes/s | 1.02 | 2.8% |
| interop/python-copyinto-gpundarray-view-throughput | 1,048,576 | 8.636e+09 bytes/s | 8.955e+09 bytes/s | 1.04 | 2.8% |
| interop/python-copyinto-gpundarray-view-throughput | 4,194,304 | 2.651e+09 bytes/s | 2.707e+09 bytes/s | 1.02 | 22.7% |
| interop/python-copyinto-gpundarray-view-throughput | 16,777,216 | 4.613e+09 bytes/s | 4.672e+09 bytes/s | 1.01 | 29.2% |
| interop/python-to-gpundarray-strided-throughput | 1,048,576 | 8.812e+08 bytes/s | 1.378e+09 bytes/s | 1.56 | 2.7% |
| interop/python-to-gpundarray-strided-throughput | 4,194,304 | 1.094e+09 bytes/s | 1.146e+09 bytes/s | 1.05 | 13.5% |
| interop/python-to-gpundarray-strided-throughput | 16,777,216 | 1.319e+09 bytes/s | 1.339e+09 bytes/s | 1.02 | 3.2% |
| objects/glyphfield-set-cpu-data-upload-throughput | 16,384 | 6.319e+07 instances/s | 6.451e+07 instances/s | 1.02 | 3.5% |
| objects/glyphfield-set-cpu-data-upload-throughput | 131,072 | 6.392e+07 instances/s | 6.536e+07 instances/s | 1.02 | 2.0% |
| objects/glyphfield-set-cpu-data-upload-throughput | 524,288 | 9.398e+07 instances/s | 9.426e+07 instances/s | 1 | 2.5% |
| objects/latticespace-set-data-upload-throughput | 16,384 | 3.429e+08 cells/s | 3.737e+08 cells/s | 1.09 | 2.7% |
| objects/latticespace-set-data-upload-throughput | 131,072 | 5.153e+08 cells/s | 5.35e+08 cells/s | 1.04 | 4.5% |
| objects/latticespace-set-data-upload-throughput | 524,288 | 6.028e+08 cells/s | 6.348e+08 cells/s | 1.05 | 4.2% |
| objects/nodelink-update-node-positions-upload-throughput | 16,384 | 7.343e+07 nodes/s | 7.563e+07 nodes/s | 1.03 | 6.4% |
| objects/nodelink-update-node-positions-upload-throughput | 131,072 | 8.439e+07 nodes/s | 8.786e+07 nodes/s | 1.04 | 4.0% |
| objects/nodelink-update-node-positions-upload-throughput | 524,288 | 1.079e+08 nodes/s | 1.103e+08 nodes/s | 1.02 | 7.9% |
| objects/pointcloud-set-data-upload-throughput | 16,384 | 2.464e+08 points/s | 2.525e+08 points/s | 1.03 | 4.3% |
| objects/pointcloud-set-data-upload-throughput | 131,072 | 2.586e+08 points/s | 2.644e+08 points/s | 1.02 | 3.6% |
| objects/pointcloud-set-data-upload-throughput | 524,288 | 3.832e+08 points/s | 3.923e+08 points/s | 1.02 | 2.7% |
| objects/splatfield-refresh-wasm-upload-throughput | 16,384 | 6.099e+07 splats/s | 6.221e+07 splats/s | 1.02 | 3.6% |
| objects/splatfield-refresh-wasm-upload-throughput | 131,072 | 6.317e+07 splats/s | 6.436e+07 splats/s | 1.02 | 8.1% |
| objects/splatfield-refresh-wasm-upload-throughput | 524,288 | 9.497e+07 splats/s | 9.522e+07 splats/s | 1 | 3.4% |

## Operation detail

| Benchmark | Size | Operation median | Operation p95 | Submit median | Submit p95 |
|---|---:|---:|---:|---:|---:|
| compute/compute-create-pipeline-latency | 1 | 0.8225 ms | 0.951 ms | 0.09 ms | 0.11 ms |
| compute/compute-create-pipeline-latency | 8 | 4.44 ms | 6.342 ms | 0.205 ms | 0.4335 ms |
| compute/compute-create-pipeline-latency | 32 | 22.6 ms | 28.73 ms | 0.57 ms | 1.186 ms |
| interact/renderer-pointcloud-pick-latency | 65,536 | 2.75 ms | 3.541 ms | 0.13 ms | 0.185 ms |
| interact/renderer-pointcloud-pick-latency | 262,144 | 2.895 ms | 4.058 ms | 0.145 ms | 0.2042 ms |
| render/renderer-antialias-render-frame | 1,280 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-antialias-render-frame | 2,400 | 0.015 ms | 0.035 ms | 0.015 ms | 0.03 ms |
| render/renderer-antialias-render-frame | 3,200 | 0.025 ms | 0.055 ms | 0.025 ms | 0.055 ms |
| render/renderer-data-material-render-frame | 262,144 | 0.015 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-data-material-render-frame | 2,097,152 | 0.02 ms | 0.045 ms | 0.015 ms | 0.045 ms |
| render/renderer-data-material-render-frame | 8,388,608 | 0.045 ms | 0.2613 ms | 0.045 ms | 0.255 ms |
| render/renderer-directional-shadows-render-frame | 8 | 0.025 ms | 0.045 ms | 0.025 ms | 0.04 ms |
| render/renderer-directional-shadows-render-frame | 128 | 0.095 ms | 0.12 ms | 0.095 ms | 0.12 ms |
| render/renderer-directional-shadows-render-frame | 512 | 0.29 ms | 0.35 ms | 0.29 ms | 0.345 ms |
| render/renderer-frustum-culling-render-frame | 128 | 0.02 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-frustum-culling-render-frame | 2,048 | 0.12 ms | 0.145 ms | 0.115 ms | 0.145 ms |
| render/renderer-frustum-culling-render-frame | 8,192 | 0.45 ms | 0.53 ms | 0.45 ms | 0.525 ms |
| render/renderer-glyphfield-render-frame | 16,384 | 0.015 ms | 0.03 ms | 0.015 ms | 0.03 ms |
| render/renderer-glyphfield-render-frame | 131,072 | 0.0625 ms | 0.3593 ms | 0.06 ms | 0.345 ms |
| render/renderer-glyphfield-render-frame | 524,288 | 0.125 ms | 0.6513 ms | 0.12 ms | 0.6113 ms |
| render/renderer-latticespace-render-frame | 32,768 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-latticespace-render-frame | 262,144 | 0.045 ms | 0.14 ms | 0.045 ms | 0.1372 ms |
| render/renderer-latticespace-render-frame | 1,000,000 | 0.0775 ms | 0.395 ms | 0.075 ms | 0.3783 ms |
| render/renderer-many-meshes-render-frame | 64 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-many-meshes-render-frame | 1,024 | 0.075 ms | 0.095 ms | 0.075 ms | 0.095 ms |
| render/renderer-many-meshes-render-frame | 4,096 | 0.26 ms | 0.34 ms | 0.26 ms | 0.34 ms |
| render/renderer-many-pointclouds-render-frame | 16 | 0.02 ms | 0.03 ms | 0.02 ms | 0.025 ms |
| render/renderer-many-pointclouds-render-frame | 256 | 0.13 ms | 0.175 ms | 0.13 ms | 0.175 ms |
| render/renderer-many-pointclouds-render-frame | 1,024 | 0.48 ms | 0.5872 ms | 0.48 ms | 0.585 ms |
| render/renderer-mesh-render-frame | 262,144 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-mesh-render-frame | 2,097,152 | 0.02 ms | 0.045 ms | 0.02 ms | 0.045 ms |
| render/renderer-mesh-render-frame | 8,388,608 | 0.04 ms | 0.2488 ms | 0.04 ms | 0.2425 ms |
| render/renderer-mixed-materials-render-frame | 64 | 0.02 ms | 0.03 ms | 0.02 ms | 0.03 ms |
| render/renderer-mixed-materials-render-frame | 1,024 | 0.085 ms | 0.105 ms | 0.08 ms | 0.1 ms |
| render/renderer-mixed-materials-render-frame | 4,096 | 0.265 ms | 0.32 ms | 0.26 ms | 0.32 ms |
| render/renderer-mixed-scientific-scene-render-frame | 4 | 0.04 ms | 0.075 ms | 0.04 ms | 0.075 ms |
| render/renderer-mixed-scientific-scene-render-frame | 16 | 0.14 ms | 0.4363 ms | 0.14 ms | 0.425 ms |
| render/renderer-mixed-scientific-scene-render-frame | 64 | 0.6825 ms | 1.793 ms | 0.68 ms | 1.77 ms |
| render/renderer-nodelink-render-frame | 1,024 | 0.015 ms | 0.025 ms | 0.015 ms | 0.025 ms |
| render/renderer-nodelink-render-frame | 16,384 | 0.045 ms | 0.1772 ms | 0.045 ms | 0.1673 ms |
| render/renderer-nodelink-render-frame | 65,536 | 0.0925 ms | 0.523 ms | 0.0875 ms | 0.503 ms |
| render/renderer-occlusion-culling-render-frame | 64 | 0.05 ms | 0.075 ms | 0.05 ms | 0.07 ms |
| render/renderer-occlusion-culling-render-frame | 512 | 0.255 ms | 0.315 ms | 0.255 ms | 0.31 ms |
| render/renderer-occlusion-culling-render-frame | 2,048 | 1.05 ms | 1.332 ms | 1.045 ms | 1.325 ms |
| render/renderer-pointcloud-render-frame | 65,536 | 0.015 ms | 0.02 ms | 0.01 ms | 0.02 ms |
| render/renderer-pointcloud-render-frame | 262,144 | 0.015 ms | 0.025 ms | 0.015 ms | 0.02 ms |
| render/renderer-pointcloud-render-frame | 1,048,576 | 0.035 ms | 0.1423 ms | 0.035 ms | 0.14 ms |
| render/renderer-splatfield-render-frame | 65,536 | 0.01 ms | 0.025 ms | 0.01 ms | 0.025 ms |
| render/renderer-splatfield-render-frame | 262,144 | 0.025 ms | 0.065 ms | 0.025 ms | 0.065 ms |
| render/renderer-splatfield-render-frame | 1,048,576 | 0.045 ms | 0.245 ms | 0.045 ms | 0.24 ms |
| render/renderer-transmission-mesh-render-frame | 16 | 0.025 ms | 0.03 ms | 0.025 ms | 0.03 ms |
| render/renderer-transmission-mesh-render-frame | 256 | 0.12 ms | 0.155 ms | 0.12 ms | 0.155 ms |
| render/renderer-transmission-mesh-render-frame | 1,024 | 0.44 ms | 0.53 ms | 0.44 ms | 0.53 ms |
| render/renderer-transparent-mesh-render-frame | 64 | 0.04 ms | 0.055 ms | 0.04 ms | 0.055 ms |
| render/renderer-transparent-mesh-render-frame | 1,024 | 0.45 ms | 0.545 ms | 0.45 ms | 0.54 ms |
| render/renderer-transparent-mesh-render-frame | 4,096 | 1.795 ms | 2.015 ms | 1.79 ms | 2.015 ms |
| scaling/scale-service-percentile-stats-latency | 65,536 | 10.93 ms | 13.24 ms | 8.39 ms | 10.4 ms |
| scaling/scale-service-percentile-stats-latency | 1,048,576 | 9.387 ms | 13.35 ms | 7.597 ms | 10.82 ms |
| scaling/scale-service-percentile-stats-latency | 8,388,608 | 13.46 ms | 16.13 ms | 10.84 ms | 13.29 ms |
| scaling/scale-service-percentile-stats-latency | 16,777,216 | 19.5 ms | 22.41 ms | 16.67 ms | 19.92 ms |
