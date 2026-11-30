# createGlyphField#colormap

## Summary
createGlyphField#colormap gets or sets the built-in name or borrowed `Colormap` used by scalar mode. It defaults to `"viridis"`. Assignment affects subsequent scalar-color rendering and emits a `"colormap"` event.

## Syntax
```ts
GlyphField.colormap: GlyphColormap | Colormap
const value = glyphField.colormap;
glyphField.colormap = "magma";
```

## Returns
`GlyphColormap | Colormap` - Current built-in name or borrowed `Colormap` instance.

## Type Details
### GlyphColormap

```ts
type GlyphColormap = BuiltinColormapName;
```

### BuiltinColormapName

```ts
type BuiltinColormapName =
    | "grayscale" | "turbo" | "viridis" | "magma" | "plasma" | "inferno"
    | "cividis" | "coolwarm" | "twilight" | "hsv";
```

## See Also
- [color.map.fromStops](./color-map-fromstops.md)
- [createGlyphField#colorMode](./createglyphfield-colormode.md)
- [createGlyphField#getColormapForBinding](./createglyphfield-getcolormapforbinding.md)
