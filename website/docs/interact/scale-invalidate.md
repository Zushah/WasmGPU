# scale.invalidate

## Summary
scale.invalidate removes cached stats entries for a specific source buffer.
Call this after writing new values into a buffer when you reuse the same cache identity.
Invalidation can target either a raw `GPUBuffer` source or a full `ScaleSourceDescriptor`.

## Syntax
```ts
WasmGPU.scale.invalidate(sourceOrDescriptor: ScaleBufferSource | ScaleSourceDescriptor): void
wgpu.scale.invalidate(sourceOrDescriptor);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `sourceOrDescriptor` | <code>ScaleBufferSource &#124; ScaleSourceDescriptor</code> | Yes | Source identity whose cached stats should be removed. |

## Returns
`void` - No value is returned.

## Type Details
```ts
type ScaleBufferSource = GPUBuffer | { buffer: GPUBuffer; byteLength?: number };

type ScaleSourceDescriptor = {
    buffer: ScaleBufferSource;
    count: number;
    componentCount?: number;
    componentIndex?: number;
    valueMode?: "component" | "magnitude";
    stride?: number;
    offset?: number;
    revision?: number;
};
```

A live `StorageBuffer` is accepted through its `{ buffer, byteLength }` shape and keeps its own logical range and cache identity when passed directly. A plain structural wrapper around the raw handle uses the raw buffer's identity and starts at its byte zero.

Pass the `StorageBuffer` itself or a scale descriptor whose `buffer` is that wrapper to invalidate its entries. Distinct wrappers over the same GPU buffer cache independently.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const storage = wgpu.compute.createStorageBuffer({ data: new Float32Array([1, 2, 3]) });
const source = { buffer: storage, count: 3 };

await wgpu.scale.requestStats({ source });
storage.write(new Float32Array([4, 5, 6]));
wgpu.scale.invalidate(source);
const fresh = await wgpu.scale.requestStats({ source });
console.log(fresh.min, fresh.max); // 4, 6
storage.destroy();
```

## See Also
- [compute.wrapStorageBuffer](../compute/compute-wrapstoragebuffer.md)
- [scale.requestStats](./scale-requeststats.md)
- [scale.clearCache](./scale-clearcache.md)
