# compute.createStorageBuffer#readAs

## Summary
compute.createStorageBuffer#readAs reads buffer data and interprets it as a typed array.
It is a typed convenience wrapper over `read`.
Use this when the buffer stores homogeneous scalar elements (for example `Float32Array` or `Uint32Array`).
The returned array owns its CPU memory. The byte count must be divisible by the constructor's `BYTES_PER_ELEMENT`. The same wrapper-relative range and alignment checks apply as for `read`.

## Syntax
```ts
WasmGPU.compute.createStorageBuffer(...).readAs<T extends ArrayBufferView<ArrayBuffer>>(ctor: TypedArrayConstructor<T>, srcOffsetBytes?: number, sizeBytes?: number): Promise<T>
const out = await storage.readAs(Float32Array, srcOffsetBytes, sizeBytes);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `ctor` | `TypedArrayConstructor<T>` | Yes | Typed-array constructor used to decode bytes (for example `Float32Array`). |
| `srcOffsetBytes` | `number` | No | Byte offset where readback starts. |
| `sizeBytes` | `number` | No | Byte count to decode; defaults to the remaining readable range. |

## Returns
`Promise<T>` - Resolves to a typed array view over a fresh CPU buffer.

## Type Details
```ts
interface TypedArrayConstructor<T extends ArrayBufferView<ArrayBuffer>> {
    readonly BYTES_PER_ELEMENT: number;
    new(buffer: ArrayBuffer, byteOffset?: number, length?: number): T;
}
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const storage = wgpu.compute.createStorageBuffer({
    data: new Float32Array([1.5, 2.5, 3.5, 4.5]),
    copySrc: true
});

const out = await storage.readAs(Float32Array);
console.log(Array.from(out));
```

## See Also
- [compute.createStorageBuffer#read](./compute-createstoragebuffer-read.md)
- [compute.createStorageBuffer#canReadback](./compute-createstoragebuffer-canreadback.md)
- [compute.readback.readAs](./compute-readback-readas.md)
- [compute.readback.readF32](./compute-readback-readf32.md)
- [compute.readback.readU32](./compute-readback-readu32.md)
