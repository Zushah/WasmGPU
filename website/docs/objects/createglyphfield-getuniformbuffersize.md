# createGlyphField#getUniformBufferSize

## Summary

createGlyphField#getUniformBufferSize gives the byte count to allocate when uploading [getUniformData](./createglyphfield-getuniformdata.md) in a custom pass.

## Syntax
```ts
GlyphField.getUniformBufferSize(): number
const result = glyphField.getUniformBufferSize();
```

## Returns
`number` - `112` bytes for 28 `f32` values.

## See Also
- [createGlyphField#getUniformData](./createglyphfield-getuniformdata.md)
