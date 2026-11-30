# createGlyphField#lit

## Summary

createGlyphField#lit controls whether scene lights shade the glyphs. It defaults to `false` so glyph colors remain visible without scene lights. Changing it marks the uniforms dirty.

## Syntax
```ts
GlyphField.lit: boolean
const value = glyphField.lit;
glyphField.lit = true;
```

## Returns
`boolean` - Whether scene lighting is enabled for the glyph field.

## See Also
- [createGlyphField#dirtyUniforms](./createglyphfield-dirtyuniforms.md)
- [createGlyphField#getUniformData](./createglyphfield-getuniformdata.md)
