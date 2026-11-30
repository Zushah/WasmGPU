# compute.kernels

## Summary
compute.kernels runs common numerical operations on GPU ndarrays. The operation selects an implementation from the input dtype, which must be supported by that operation. Use `compute.ndarray.toGPU` for CPU input and `compute.ndarray.cast` to align operand dtypes.

## Syntax
```ts
readonly kernels: ComputeKernels
const kernels = wgpu.compute.kernels;
```

## Available APIs
- Elementwise [add](./compute-kernels-add.md), [sub](./compute-kernels-sub.md), [mul](./compute-kernels-mul.md), [scl](./compute-kernels-scl.md) and [axpy](./compute-kernels-axpy.md).
- Vector [dot](./compute-kernels-dot.md), matrix [matmul](./compute-kernels-matmul.md), and [luFactor](./compute-kernels-lufactor.md) with [luSolve](./compute-kernels-lusolve.md).
- Whole-array [sum](./compute-kernels-sum.md), [min](./compute-kernels-min.md), [max](./compute-kernels-max.md), [argmin](./compute-kernels-argmin.md) and [argmax](./compute-kernels-argmax.md).
- [scanExclusive](./compute-kernels-scanexclusive.md), [histogram](./compute-kernels-histogram.md), [compact](./compute-kernels-compact.md), [sort](./compute-kernels-sort.md) and [sortPairs](./compute-kernels-sortpairs.md).
- [scaleExtract](./compute-kernels-scaleextract.md), [scaleHistogram](./compute-kernels-scalehistogram.md) and [scaleRemap](./compute-kernels-scaleremap.md) for custom scalar display pipelines.

## Type Details
```ts
type KernelDispatchOptions = {
    encoder?: GPUCommandEncoder;
    label?: string;
    validateLimits?: boolean;
};
type KernelOutputOptions = KernelDispatchOptions & NdarrayGPUOptions & {
    out?: GPUndarray;
};
type ElementwiseOptions = KernelOutputOptions;
type KernelScalar = number | ComplexScalar;
```

Inputs and supplied outputs must be live GPU arrays on the kernel device. An `out` must have the required dtype and shape and be C-contiguous. A returned array owns its storage unless it is a supplied output or an explicitly overwritten input. Destroy owned results after use. Fresh allocations use storage usage, `copySrc: true`, `copyDst: true` and a label based on the operation by default. Use `usage` to add flags. Allocation flags cannot be given for a supplied output.

A call submits its work unless you supply `encoder`. It then records in order on that encoder and leaves submission to you. Keep arrays live through submission, and submit before reading results. `validateLimits` defaults to `false` and enables an additional dispatch-count check when encoding. Buffer, binding and workgroup limits still apply.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const { ndarray: nd, kernels } = wgpu.compute;
const x = nd.fromArray("f32", [3], [2, 4, 6], { residency: "gpu" });
const total = kernels.sum(x);
const cpu = await nd.toCPU(total);
console.log(cpu.get()); // 12
cpu.destroy();
total.destroy();
x.destroy();
```

## Notes
For standalone use, import `ComputeKernels`, construct it with `new ComputeKernels(device, device.queue)`, and call `destroy()` when finished.

Most kernels accept strided inputs and can stage temporary storage when a binding is unaligned or shares a GPU buffer with a read-only operand. Check each operation for shape rules and supported aliasing. Use the ndarray namespace for axis reductions and general layout transformations.

For `add`, `sub`, `mul` and `axpy`, the strided and broadcasting path supports up to eight dimensions after adjacent dimensions with compatible strides are combined. If the layout exceeds this limit, reshape the inputs to fewer dimensions or use a packed layout where possible.

## See Also
- [WasmGPU.compute](./wasmgpu-compute.md)
- [compute.ndarray](./compute-ndarray.md)
- [compute.kernels.destroy](./compute-kernels-destroy.md)
