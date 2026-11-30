# webgpu.bindingResource

## Summary
webgpu.bindingResource normalizes one declarative binding resource for `GPUDevice.createBindGroup()`.
Raw `GPUBuffer`, `StorageBuffer`, and `UniformBuffer` values become buffer bindings. Samplers, texture views, and external textures pass through.

## Syntax
```ts
WasmGPU.webgpu.bindingResource(resource: BindingResource): GPUBindingResource
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `resource` | `BindingResource` | Yes | Raw or wrapped buffer binding, sampler, texture view, or external texture. |

## Returns
`GPUBindingResource` - WebGPU-ready resource. Buffer wrappers become `{ buffer, offset?, size? }`; non-buffer resources pass through.

## Type Details
```ts
type BufferResource = GPUBuffer | StorageBuffer | UniformBuffer;
type BindingResource =
    | BufferResource
    | { buffer: BufferResource; offset?: number; size?: number }
    | GPUSampler
    | GPUTextureView
    | GPUExternalTexture;
```

Offsets must be non-negative integers and sizes must be positive integers. For `StorageBuffer`, an explicit offset is relative to the wrapper, and the returned offset is `storage.offsetBytes + offset`. That sum must satisfy `minStorageBufferOffsetAlignment`. The returned size must be a positive multiple of four. By default the binding covers the remaining wrapped range, or the remaining physical allocation including padding for allocated storage.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const offset = wgpu.gpu.device.limits.minStorageBufferOffsetAlignment;
const storage = wgpu.compute.createStorageBuffer({ byteLength: offset + 16 });
const resource = WasmGPU.webgpu.bindingResource({ buffer: storage, offset, size: 16 });
console.log(resource); // binding for the 16 bytes at offset
storage.destroy();
```

## See Also
- [WasmGPU.webgpu](./wasmgpu-webgpu.md)
- [webgpu.bindGroupResources](./webgpu-bindgroupresources.md)
