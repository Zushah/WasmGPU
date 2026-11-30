# compute.ndarray#layout

## Summary

compute.ndarray#layout returns the shape, byte strides and byte offset as a separate descriptor. Use it to inspect how a view addresses memory or reconstruct the same layout over compatible storage. Editing the returned shape or strides leaves the array metadata unchanged.

## Syntax
```ts
Ndarray.layout(): { shape: number[]; stridesBytes: number[]; offsetBytes: number }
const layout = ndarray.layout();
```

## Parameters
This API does not take parameters.

## Returns
`{ shape: number[]; stridesBytes: number[]; offsetBytes: number }` - Copy of ndarray layout metadata.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const a = wgpu.compute.ndarray.empty("u32", { shape: [16, 8] });
const layout = a.layout();
console.log(layout.shape, layout.stridesBytes, layout.offsetBytes);
a.destroy();
```

## Notes
The layout is relative to this array's backing range. A view can rebase that range compared with its parent. The returned shape and stride arrays are copies.

## See Also
- [compute.ndarray#shape](./compute-ndarray-shape.md)
- [compute.ndarray#ndim](./compute-ndarray-ndim.md)
- [compute.ndarray#isContiguousC](./compute-ndarray-iscontiguousc.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [GPUndarray.wrap](./gpundarray-wrap.md)
- [compute.ndarray#residency](./compute-ndarray-residency.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
