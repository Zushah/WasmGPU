# Compute

The compute subsystem of WasmGPU runs custom WGSL pipelines and built-in GPU kernels. Use ndarrays to describe multidimensional data, create views, and transfer arrays between WebAssembly memory and GPU storage.

## In This Section

- Custom pipelines, workgroup planning and dispatch
- Storage allocation, wrapping external buffers and asynchronous readback
- Ndarray creation, views, transfers and axis operations
- GPU numerical kernels and result arrays

## Overview Video

<video controls preload="metadata" poster="../assets/images/website-video-compute.png">
    <source src="../assets/videos/compute.mp4" type="video/mp4">
    <track kind="captions" src="../assets/videos/compute.vtt" srclang="en" label="English">
</video>

## Suggested Starting Points

- [WasmGPU.compute](./wasmgpu-compute.md)
- [compute.createPipeline](./compute-createpipeline.md)
- [compute.dispatchFolded](./compute-dispatchfolded.md)
- [compute.wrapStorageBuffer](./compute-wrapstoragebuffer.md)
- [compute.ndarray](./compute-ndarray.md)
- [compute.kernels](./compute-kernels.md)

Use the sidebar to navigate the full compute API surface.
