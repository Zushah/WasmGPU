# createGlyphField#markUniformsDirty

## Summary

createGlyphField#markUniformsDirty requests another upload of the packed visual settings. Use it when a custom integration needs the next uniform refresh to write the current values again. It leaves instance-upload state separate.

## Syntax
```ts
GlyphField.markUniformsDirty(): void
glyphField.markUniformsDirty();
```

## See Also
- [createGlyphField#dirtyUniforms](./createglyphfield-dirtyuniforms.md)
- [createGlyphField#markUniformsClean](./createglyphfield-markuniformsclean.md)
- [createGlyphField#getUniformData](./createglyphfield-getuniformdata.md)
