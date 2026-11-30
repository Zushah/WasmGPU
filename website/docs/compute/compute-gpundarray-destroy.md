# compute.GPUndarray#destroy

## Summary
compute.GPUndarray#destroy releases the underlying storage buffer only when the ndarray owns it.
Arrays created by `GPUndarray.empty` are owned; arrays created by `GPUndarray.wrap` are not.
Use this to free owned GPU allocations when they are no longer needed.
The call invalidates the array and is idempotent. Destroying a root invalidates its views. Destroying a view leaves the root live. Submit any commands that use owned storage before destroying it.

## Syntax
```ts
GPUndarray.destroy(): void
g.destroy();
```

## Parameters
This API does not take parameters.

## Returns
`void` - This method does not return a value.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const g = wgpu.compute.ndarray.empty("u32", { shape: [1024] }, { residency: "gpu" });
g.destroy();

wgpu.destroy();
```

## See Also
- [GPUndarray.empty](./gpundarray-empty.md)
- [GPUndarray.wrap](./gpundarray-wrap.md)
- [compute.ndarray.toCPU](./compute-ndarray-tocpu.md)
- [compute.GPUndarray#bindingResource](./compute-gpundarray-bindingresource.md)
- [compute.destroy](./compute-destroy.md)
