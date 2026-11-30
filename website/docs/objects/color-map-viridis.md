# color.map.viridis

## Summary

color.map.viridis maps increasing values from purple through blue-green to yellow. It uses a lightness progression for ordered scalar data and serves as the default colormap for lattice spaces.

## Syntax
```ts
WasmGPU.color.map.viridis(): Colormap
const result = wgpu.color.map.viridis();
```

## Returns
`Colormap` - Shared 256-texel, linearly filtered map for CPU or GPU sampling. Equivalent to `WasmGPU.color.map.builtin("viridis")`.

## See Also
- [color.map.builtin](./color-map-builtin.md)
- [color.map.fromPalette](./color-map-frompalette.md)
- [color.map.fromStops](./color-map-fromstops.md)
