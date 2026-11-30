# webgpu.bindGroupResources

## Summary
webgpu.bindGroupResources normalizes a binding record or entry array into `GPUBindGroupEntry[]`.
It validates binding indices, rejects duplicate bindings, and normalizes every resource with `WasmGPU.webgpu.bindingResource`.

A `StorageBuffer` entry uses an offset relative to the wrapper, including in an explicit `{ buffer, offset, size }` binding. An omitted size covers the remaining wrapped bytes or the remaining padded allocation for a created buffer.

## Syntax
```ts
WasmGPU.webgpu.bindGroupResources(resources: BindGroupResources, context?: string): GPUBindGroupEntry[]
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `resources` | `BindGroupResources` | Yes | Binding-indexed record or explicit binding/resource entries. |
| `context` | `string` | No | Error-message prefix; defaults to `"WebGPU bind group resources"`. |

## Returns
`GPUBindGroupEntry[]` - Normalized entries in record-key or input-array order.

## Type Details
```ts
type BindGroupResources =
    | Record<number, BindingResource>
    | ReadonlyArray<{ binding: number; resource: BindingResource }>;
```

Record keys must be canonical non-negative integer strings.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const storage = wgpu.compute.createStorageBuffer({ byteLength: 16 });
const uniforms = wgpu.compute.createUniformBuffer({ byteLength: 64 });
const entries = WasmGPU.webgpu.bindGroupResources({
    0: storage,
    1: { buffer: uniforms, offset: 0, size: 64 }
});
console.log(entries);
uniforms.destroy();
storage.destroy();
```

## See Also
- [WasmGPU.webgpu](./wasmgpu-webgpu.md)
- [webgpu.bindingResource](./webgpu-bindingresource.md)
- [compute.createPipeline#createBindGroup](../compute/compute-createpipeline-createbindgroup.md)
