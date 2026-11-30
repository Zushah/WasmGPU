# compute.ndarray#ndim

## Summary

compute.ndarray#ndim is the logical rank of a CPU or GPU ndarray. A scalar has rank zero. An array with an empty dimension still counts that axis. Use the rank when validating an axis argument or sizing a logical index.

## Syntax
```ts
Ndarray.ndim: number
const rank = ndarray.ndim;
```

## Parameters
This API does not take parameters.

## Returns
`number` - Number of dimensions in the ndarray shape.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const a = wgpu.compute.ndarray.empty("f32", { shape: [64, 32, 8] });
console.log(a.ndim);
a.destroy();
```

## See Also
- [compute.ndarray#shape](./compute-ndarray-shape.md)
- [compute.ndarray#layout](./compute-ndarray-layout.md)
- [compute.ndarray#isContiguousC](./compute-ndarray-iscontiguousc.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [GPUndarray.empty](./gpundarray-empty.md)
- [compute.ndarray#residency](./compute-ndarray-residency.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
