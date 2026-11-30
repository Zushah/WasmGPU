# compute.ndarray#residency

## Summary
compute.ndarray#residency identifies where ndarray data currently lives.
CPUndarray instances report `"cpu"` and GPUndarray instances report `"gpu"`.
Use this to route operations to CPU APIs or GPU dispatch paths.
This property is read-only and intrinsic to the concrete ndarray type.

## Syntax
```ts
Ndarray.residency: NdarrayResidency
const where = ndarray.residency;
```

## Parameters
This API does not take parameters.

## Returns
`NdarrayResidency` - Data residency enum for the ndarray.

## Type Details
```ts
type NdarrayResidency = "cpu" | "gpu";
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const cpu = wgpu.compute.ndarray.empty("f32", { shape: [4, 4] });
const gpu = wgpu.compute.ndarray.toGPU(cpu);

console.log(cpu.residency, gpu.residency);
cpu.destroy();
gpu.destroy();
```

## See Also
- [compute.ndarray.toGPU](./compute-ndarray-togpu.md)
- [compute.ndarray.toCPU](./compute-ndarray-tocpu.md)
- [compute.ndarray#layout](./compute-ndarray-layout.md)
- [compute.ndarray#wgslElementType](./compute-ndarray-wgslelementtype.md)
- [compute.ndarray#ndim](./compute-ndarray-ndim.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
