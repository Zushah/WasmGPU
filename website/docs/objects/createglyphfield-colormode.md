# createGlyphField#colorMode

## Summary
createGlyphField#colorMode selects how glyphs get their colors. The default `"rgba"` reads one RGBA tuple per instance. `"scalar"` maps each attribute record through the scale transform and colormap. Supply attributes for either mode, or choose `"solid"` to use one `solidColor` for the field. Changing modes marks uniforms dirty.

## Syntax
```ts
GlyphField.colorMode: GlyphColorMode
const value = glyphField.colorMode;
glyphField.colorMode = "scalar";
```

## Returns
`"rgba" | "scalar" | "solid"` - Current glyph coloring mode.

## Type Details
### GlyphColorMode

```ts
type GlyphColorMode = "rgba" | "scalar" | "solid";
```

## See Also
- [createGlyphField#colormap](./createglyphfield-colormap.md)
- [createGlyphField#solidColor](./createglyphfield-solidcolor.md)
