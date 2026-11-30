# compute.readback.read

## Summary
compute.readback.read copies a byte range from a readable GPU source into CPU memory.
Supported sources are a raw `GPUBuffer` or WasmGPU `StorageBuffer`.
For a non-empty read, the ring submits a staging copy at invocation, even when all slots are busy. Submit commands that write the source before calling `read`. Later queue writes cannot change the snapshot.

The source needs `COPY_SRC` usage. Offsets are four-byte aligned and relative to the logical start of a wrapped buffer. Both the requested range and the four-byte-rounded copy must fit. An allocated wrapper can use its physical padding for the rounded copy.

## Syntax
```ts
WasmGPU.compute.readback.read(src: ReadbackSource, srcOffsetBytes?: number, sizeBytes?: number, opts?: { label?: string }): Promise<ArrayBuffer>
const bytes = await wgpu.compute.readback.read(src, srcOffsetBytes, sizeBytes, opts);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `src` | `ReadbackSource` | Yes | Source GPU buffer (`GPUBuffer` or `StorageBuffer`) to copy from. |
| `srcOffsetBytes` | `number` | No | Source byte offset (must be integer, non-negative, and 4-byte aligned). |
| `sizeBytes` | `number` | No | Requested byte count; defaults to remaining source bytes. |
| `opts` | `{ label?: string }` | No | Optional debug label for encoder/copy instrumentation. |

## Returns
`Promise<ArrayBuffer>` - Resolves to CPU-owned bytes for the requested range.

## Type Details
```ts
type ReadbackSource = GPUBuffer | StorageBuffer;
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const storage = wgpu.compute.createStorageBuffer({ data: new Uint32Array([4, 8, 12, 16]), copySrc: true });
const bytes = await wgpu.compute.readback.read(storage, 0, 16, { label: "read-u32" });

console.log(bytes.byteLength);
```

## See Also
- [compute.readback.snapshot](./compute-readback-snapshot.md)
- [compute.readback.readAs](./compute-readback-readas.md)
- [compute.readback.readF32](./compute-readback-readf32.md)
- [compute.readback.readU32](./compute-readback-readu32.md)
- [compute.readback.readScalarF32](./compute-readback-readscalarf32.md)
- [compute.readback.readScalarU32](./compute-readback-readscalaru32.md)
