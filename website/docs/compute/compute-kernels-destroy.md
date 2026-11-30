# compute.kernels.destroy

## Summary
compute.kernels.destroy clears cached pipelines and releases resources owned by the kernel service. The compute service releases its shared resources during `compute.destroy()`. Callers still own input arrays and any arrays allocated by a kernel.

## Syntax
```ts
WasmGPU.compute.kernels.destroy(): void
wgpu.compute.kernels.destroy();
```

## Parameters
This API does not take parameters.

## Returns
`void` - This method does not return a value.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const { ndarray: nd, kernels } = wgpu.compute;
const input = nd.fromArray("f32", [3], [1, 2, 3], { residency: "gpu" });
const result = kernels.sum(input);

result.destroy();
input.destroy();
wgpu.destroy();
```

## See Also
- [compute.kernels](./compute-kernels.md)
- [compute.destroy](./compute-destroy.md)
- [compute.GPUndarray#destroy](./compute-gpundarray-destroy.md)
