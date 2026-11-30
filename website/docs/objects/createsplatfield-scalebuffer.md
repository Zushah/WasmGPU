# createSplatField#scaleBuffer

## Summary

createSplatField#scaleBuffer exposes the packed GPU scale channel. The first three lanes of each row are the local axis scales used with the corresponding quaternion.

## Syntax

```ts
SplatField.scaleBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - Four `f32` lanes per splat in `[sx, sy, sz, padding]` order, or `null` before GPU storage is available. The CPU descriptor takes three scale values per splat.

## See Also

- [createSplatField#upload](./createsplatfield-upload.md)
- [createSplatField#setWasmScale](./createsplatfield-setwasmscale.md)
