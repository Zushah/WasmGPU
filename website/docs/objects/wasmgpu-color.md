# WasmGPU.color

## Summary
WasmGPU.color provides continuous colormaps, categorical palettes and color-space helpers. Access the same namespace through `WasmGPU.color` or `wgpu.color`. Standalone helpers such as `parseColor` are also available as named package exports.

## Syntax
```ts
const color = WasmGPU.color;
const map = color.map.viridis();
```

## Available APIs
- [color.map.builtin](./color-map-builtin.md) and its convenience methods return continuous maps.
- [color.map.fromStops](./color-map-fromstops.md), [color.map.fromPalette](./color-map-frompalette.md) and [color.map.fromGPUTextureView](./color-map-fromgputextureview.md) create maps from caller data.
- [color.palette.builtin](./color-palette-builtin.md) supplies categorical maps and [color.palette.swatch](./color-palette-swatch.md) selects an individual color.
- [color.parse](./color-parse.md), [color.srgbToLinear and linearToSrgb](./color-srgbtolinear.md) and [color.toOklab and fromOklab](./color-tooklab.md) convert color representations.
- [color.domain](./color-domain.md) maps a complex value to a color.

## Example
```js
import WasmGPU from "@zushah/wasmgpu";

const map = WasmGPU.color.map.viridis();
const color = map.sampleCPU(0.5); // Linear RGBA
console.log(color);
```

## Notes
Use the named `Colormap` class for the equivalent static factories. The class constructor accepts an options object with `label`, a positive integer `width`, a `filter` and optional `lut` or `external` data. For a CPU-backed map, `lut` is a `Uint8Array` of exactly `width * 4` bytes in RGBA order, with sRGB RGB and linear alpha. Keep that input array immutable after construction. Prefer `fromGPUTextureView` for borrowed GPU resources.

Material and plot colors use linear RGB. Colormap input tables can accept sRGB colors, and CPU samples default to linear RGB so they match shader samples. Request sRGB samples from a map for display in CSS.

## See Also
- [colormap#sampleCPU](./colormap-samplecpu.md)
- [colormap#getGPUResources](./colormap-getgpuresources.md)
- [WasmGPU.material](./wasmgpu-material.md)
