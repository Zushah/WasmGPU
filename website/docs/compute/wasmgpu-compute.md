# WasmGPU.compute

## Summary
WasmGPU.compute is the instance-bound WebGPU compute surface. It creates buffers and pipelines, dispatches work, creates and transforms CPU and GPU ndarrays, provides reusable readback resources, and owns the built-in compute-kernel library for the `WasmGPU` instance.

Canonical documentation namepaths keep directly traversable services and static members dotted, such as `compute.kernels.*` and `compute.ndarray.fromArray`, and use `#` for returned-object members, such as `compute.CPUndarray#data` and `compute.createStorageBuffer#read`.

## Syntax
```ts
const compute = wgpu.compute;
```

`compute` is created with the `WasmGPU` instance and shares its `GPUDevice` and `GPUQueue`. Callers own resources returned by its creation methods; destroying the engine destroys the compute service itself but does not destroy caller-created buffers and pipelines.

## Available APIs
- [compute.readback](./compute-readback.md) reads GPU results into JavaScript or WebAssembly memory.
- [compute.wrapStorageBuffer](./compute-wrapstoragebuffer.md) exposes a range of a caller-supplied GPU buffer.
- [compute.dispatchFolded](./compute-dispatchfolded.md) plans dispatches for shaders that decode flattened workgroup IDs.
- [compute.createStorageBuffer](./compute-createstoragebuffer.md) and [compute.createUniformBuffer](./compute-createuniformbuffer.md) create GPU buffer wrappers.
- [compute.createPipeline](./compute-createpipeline.md) creates a compute pipeline for caller-authored WGSL.
- [compute.dispatch](./compute-dispatch.md) and related helpers encode or submit compute work.
- [compute.ndarray](./compute-ndarray.md) creates, transfers and transforms arrays.
- [compute.kernels](./compute-kernels.md) runs numerical primitives on GPU ndarrays.
- [compute.readback.readF32](./compute-readback-readf32.md) reads GPU results asynchronously.

## Type Details
For a standalone compute service, import `Compute` and construct it with `new Compute(device, device.queue, desc)`. Call `destroy()` when finished.

```ts
type ComputeDescriptor = {
    readback?: ReadbackRingDescriptor;
    scratch?: ScratchAllocatorDescriptor;
    ndarray?: NdarrayDescriptor;
};

type ScratchAllocatorDescriptor = { maxRetainedBytes?: number };
type NdarrayDescriptor = { maxCPUIntermediateBytes?: number };
```

Omitting `readback` uses the same defaults as `createReadbackRing()`. The idle GPU scratch retention budget and the preferred CPU resize intermediate budget each default to 64 MiB and accept non-negative safe integers. The resize preference guides planning and can be exceeded when a resize needs a larger intermediate.

## See Also
- [WasmGPU.gpu](../render/wasmgpu-gpu.md)
- [WasmGPU.python](../interop/wasmgpu-python.md)
- [WasmGPU.scale](../interact/wasmgpu-scale.md)
