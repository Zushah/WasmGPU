# createGlyphField#transform

## Summary
createGlyphField#transform moves the entire field. Positions, rotations and scales in the instance channels remain relative to the field. Use the transform for a shared placement and the instance channels for per-glyph placement.

## Syntax
```ts
readonly GlyphField.transform: Transform
field.transform.setPosition(0, 2, 0);
```

## Returns
`Transform` - The live transform used by rendering and world bounds. The field disposes it when destroyed.

## Notes
Set `field.visible` to `false` to hide the field without removing it from the scene. Assign `field.name` for [scene lookup](../world/createscene-findglyphfieldbyname.md). Visibility defaults to `true` and the name defaults to `null`.

## See Also
- [WasmGPU.createGlyphField](./wasmgpu-createglyphfield.md)
- [createGlyphField#positionsBuffer](./createglyphfield-positionsbuffer.md)
- [createGlyphField#getWorldBounds](./createglyphfield-getworldbounds.md)
- [createTransform#setParent](../render/createtransform-setparent.md)
