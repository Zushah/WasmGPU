# compute.GPUndarray#residency

## Summary
compute.GPUndarray#residency reports where GPUndarray data is stored.
For GPUndarray this always returns `"gpu"`.
Use this in generic ndarray utilities that accept either CPU or GPU arrays.
This value is read-only.

## Syntax
```ts
GPUndarray.residency: NdarrayResidency
const where = g.residency;
```

## Parameters
This API does not take parameters.

## Returns
`NdarrayResidency` - Always `"gpu"` for GPUndarray.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const g = wgpu.compute.ndarray.empty("f32", { shape: [16] }, { residency: "gpu" });
console.log(g.residency);
g.destroy();
```

## See Also
- [compute.ndarray#residency](./compute-ndarray-residency.md)
- [compute.CPUndarray#residency](./compute-cpundarray-residency.md)
- [compute.ndarray.toCPU](./compute-ndarray-tocpu.md)
- [compute.ndarray.toGPU](./compute-ndarray-togpu.md)
- [GPUndarray.empty](./gpundarray-empty.md)
