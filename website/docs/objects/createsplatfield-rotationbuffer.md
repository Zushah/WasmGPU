# createSplatField#rotationBuffer

## Summary

createSplatField#rotationBuffer exposes the per-splat GPU orientation channel. Each row contains a quaternion in `[x, y, z, w]` order.

## Syntax

```ts
SplatField.rotationBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - Current buffer with four `f32` values per splat, or `null` before GPU storage is available. Re-read the handle after source replacement or a Wasm refresh that grows storage.

## See Also

- [createSplatField#upload](./createsplatfield-upload.md)
- [createSplatField#setWasmRotation](./createsplatfield-setwasmrotation.md)
