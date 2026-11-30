# color.map.inferno

## Summary

color.map.inferno maps increasing values from near-black through red and orange to pale yellow. Use the dark endpoint to keep low intensities subdued while making high responses stand out.

## Syntax
```ts
WasmGPU.color.map.inferno(): Colormap
const result = wgpu.color.map.inferno();
```

## Returns
`Colormap` - Shared 256-texel, linearly filtered map for CPU or GPU sampling. Equivalent to `WasmGPU.color.map.builtin("inferno")`.

## See Also
- [color.map.builtin](./color-map-builtin.md)
- [color.map.fromPalette](./color-map-frompalette.md)
- [color.map.fromStops](./color-map-fromstops.md)
