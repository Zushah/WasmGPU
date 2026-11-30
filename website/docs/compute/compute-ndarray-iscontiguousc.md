# compute.ndarray#isContiguousC

## Summary

compute.ndarray#isContiguousC tells you whether logical row-major traversal visits a packed run of elements. A nonzero byte offset is allowed and length-one axes do not affect the check. Use it to decide whether to read CPU elements via `data()` or first materialize the view with [contiguous](./compute-ndarray-contiguous.md).

## Syntax
```ts
Ndarray.isContiguousC: boolean
const contiguous = ndarray.isContiguousC;
```

## Parameters
This API does not take parameters.

## Returns
`boolean` - `true` when layout is contiguous in row-major order. Scalars and empty arrays count as contiguous.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const a = wgpu.compute.ndarray.empty("f32", { shape: [8, 8] });
console.log(a.isContiguousC);
a.destroy();
```

## See Also
- [compute.ndarray#layout](./compute-ndarray-layout.md)
- [compute.CPUndarray#data](./compute-cpundarray-data.md)
- [compute.CPUndarray#backingBytes](./compute-cpundarray-backingbytes.md)
- [compute.ndarray#ndim](./compute-ndarray-ndim.md)
- [compute.ndarray#residency](./compute-ndarray-residency.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
