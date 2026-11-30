# compute.GPUndarray#bindingResource

## Summary
compute.GPUndarray#bindingResource returns a bindable storage-buffer resource descriptor.
The descriptor uses the ndarray's `buffer` (a `StorageBuffer` wrapper), `baseOffsetBytes` within that wrapper and a size rounded up to four bytes.
Use this directly when creating bind groups for compute pipelines.
It avoids manually calculating byte ranges for wrapped ndarray views.

## Syntax
```ts
GPUndarray.bindingResource(): { buffer: StorageBuffer; offset: number; size: number }
const resource = g.bindingResource();
```

## Parameters
This API does not take parameters.

## Returns
`{ buffer: StorageBuffer; offset: number; size: number }` - Bind-group resource descriptor for the ndarray range.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const g = wgpu.compute.ndarray.empty("f32", { shape: [256] }, { residency: "gpu" });
const resource = g.bindingResource();
console.log(resource.offset, resource.size);
g.destroy();
```

## Notes
The raw binding offset is `buffer.offsetBytes + baseOffsetBytes`. It must meet the device's storage offset alignment, and the rounded size must fit. The binding starts at the backing range, so use the ndarray's separate `offsetBytes` to find the first logical element in WGSL. For a zero-byte ndarray, choose a separate valid binding if your shader needs one.

## See Also
- [compute.GPUndarray#baseOffsetBytes](./compute-gpundarray-baseoffsetbytes.md)
- [GPUndarray.wrap](./gpundarray-wrap.md)
- [GPUndarray.empty](./gpundarray-empty.md)
- [compute.createPipeline#createBindGroup](./compute-createpipeline-createbindgroup.md)
- [compute.ndarray.toCPU](./compute-ndarray-tocpu.md)
- [compute.createPipeline](./compute-createpipeline.md)
