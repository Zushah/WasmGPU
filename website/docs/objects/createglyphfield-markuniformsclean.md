# createGlyphField#markUniformsClean

## Summary
createGlyphField#markUniformsClean clears the uniform dirty flag. The renderer clears it after writing [getUniformData](./createglyphfield-getuniformdata.md) to the GPU. In a custom pass, clear it after writing the current snapshot so pending changes reach the GPU.

## Syntax
```ts
GlyphField.markUniformsClean(): void
glyphField.markUniformsClean();
```

## See Also
- [createGlyphField#dirtyUniforms](./createglyphfield-dirtyuniforms.md)
- [createGlyphField#markUniformsDirty](./createglyphfield-markuniformsdirty.md)
- [createGlyphField#getUniformData](./createglyphfield-getuniformdata.md)
