# createSplatField#colorBuffer

## Summary

createSplatField#colorBuffer exposes the current GPU buffer for packed direct colors. When spherical harmonics supply the displayed color, the renderer still binds the direct-color slot and the field can fill it with fallback data.

## Syntax

```ts
SplatField.colorBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - Current storage with four `f32` components `[r, g, b, a]` per row, or `null` before the field has a GPU buffer. Check [externalColorBufferSrgb](./createsplatfield-externalcolorbuffersrgb.md) to distinguish sRGB from linear RGB in direct color data.

## See Also

- [createSplatField#setWasmColor](./createsplatfield-setwasmcolor.md)
- [createSplatField#shBuffer](./createsplatfield-shbuffer.md)
