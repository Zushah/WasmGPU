# compute.ndarray

## Summary
compute.ndarray creates and transforms multidimensional arrays in WebAssembly memory or WebGPU storage. Use the same namespace for layout views and transfers between `"cpu"` and `"gpu"` arrays.

## Syntax
```ts
readonly ndarray: NdarrayNamespace
const nd = wgpu.compute.ndarray;
const a = nd.fromArray("f32", [2], [1, 2]);
```

## Available APIs
- Create with [empty or zeros](./compute-ndarray-empty.md), [fromArray](./compute-ndarray-fromarray.md) or [wrap](./compute-ndarray-wrap.md).
- Transfer arrays with [toGPU](./compute-ndarray-togpu.md) and [toCPU](./compute-ndarray-tocpu.md).
- Inspect [shape and strides](./compute-ndarray-shape.md), [element type](./compute-ndarray-dtype.md), [residency](./compute-ndarray-residency.md) and [view ownership](./compute-ndarray-base.md).
- Select data with [slice](./compute-ndarray-slice.md), [transpose, swapAxes or moveAxis](./compute-ndarray-transpose.md), and [flip](./compute-ndarray-flip.md).
- Change the view shape with [reshape](./compute-ndarray-reshape.md), [squeeze or expandDims](./compute-ndarray-squeeze.md), and [broadcastTo](./compute-ndarray-broadcastto.md).
- Inspect complex components with [real or imag](./compute-ndarray-real.md) and reinterpret layout with [viewAsReal or viewAsComplex](./compute-ndarray-viewasreal.md).

- Materialize with [contiguous](./compute-ndarray-contiguous.md), convert with [cast](./compute-ndarray-cast.md) or write into existing storage with [copyInto](./compute-ndarray-copyinto.md).
- Transform fields with [pad](./compute-ndarray-pad.md), [resize](./compute-ndarray-resize.md), [resample](./compute-ndarray-resample.md) and [normalize](./compute-ndarray-normalize.md).
- Reduce along axes with [sum or prod](./compute-ndarray-sum.md), [mean](./compute-ndarray-mean.md), [var or std](./compute-ndarray-var.md), [min or max](./compute-ndarray-min.md) and [argmin or argmax](./compute-ndarray-argmin.md). Compute pairs with [minMax](./compute-ndarray-minmax.md) or [varMean and stdMean](./compute-ndarray-varmean.md).

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const nd = wgpu.compute.ndarray;
const samples = nd.fromArray("f32", [2, 3], [1, 2, 3, 4, 5, 6]);
const lastColumn = nd.slice(samples, ":, -1");
console.log(lastColumn.get(0), lastColumn.get(1)); // 3, 6
lastColumn.destroy();
samples.destroy();
```

## Notes
Use `value instanceof nd` or import the abstract `Ndarray` class and use `value instanceof Ndarray` to recognize either residency. The named `CPUndarray` and `GPUndarray` classes also support residency-specific checks and have standalone factories.

The compute service owns the namespace. `nd.destroy()` invalidates its operations. Destroy allocated arrays and views separately when finished with them.

## See Also
- [WasmGPUInterop](../interop/wasmgpuinterop.md)
- [ndarrayf.copy, pad, affine, resize and reduce](../interop/ndarrayf-copy.md)
- [WasmGPU.compute](./wasmgpu-compute.md)
- [compute.kernels](./compute-kernels.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [GPUndarray.empty](./gpundarray-empty.md)
- [WasmGPU.python](../interop/wasmgpu-python.md)
