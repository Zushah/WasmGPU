# color.map.magma

## Summary

color.map.magma maps increasing values from near-black through purple and warm pink to a pale endpoint. It gives low scalar intensities a dark background with progressively brighter colors for higher values.

## Syntax
```ts
WasmGPU.color.map.magma(): Colormap
const result = wgpu.color.map.magma();
```

## Returns
`Colormap` - Shared 256-texel, linearly filtered map for CPU or GPU sampling. Equivalent to `WasmGPU.color.map.builtin("magma")`.

## See Also
- [color.map.builtin](./color-map-builtin.md)
- [color.map.fromPalette](./color-map-frompalette.md)
- [color.map.fromStops](./color-map-fromstops.md)
