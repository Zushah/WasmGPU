# color.map.builtin

## Summary
color.map.builtin returns a shared continuous colormap by name. Each built-in has a 256-sample table and a linear filter.

## Syntax
```ts
builtin(name: BuiltinColormapName): Colormap
const map = WasmGPU.color.map.builtin("cividis");
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `BuiltinColormapName` | Yes | Registered map name. An unknown name throws. |

## Returns
`Colormap` - Shared map with CPU and GPU sampling. It is also available as `Colormap.builtin(name)`.

## Type Details
```ts
type BuiltinColormapName =
    | "grayscale" | "turbo" | "viridis" | "magma" | "plasma" | "inferno"
    | "cividis" | "coolwarm" | "twilight" | "hsv";
```

Each name also has a zero-argument convenience method. Use [`color.map.grayscale()`](./color-map-grayscale.md), [`color.map.turbo()`](./color-map-turbo.md), [`color.map.viridis()`](./color-map-viridis.md), [`color.map.magma()`](./color-map-magma.md), [`color.map.plasma()`](./color-map-plasma.md), [`color.map.inferno()`](./color-map-inferno.md), [`color.map.cividis()`](./color-map-cividis.md), [`color.map.coolwarm()`](./color-map-coolwarm.md), [`color.map.twilight()`](./color-map-twilight.md) or [`color.map.hsv()`](./color-map-hsv.md).

## Example
```js
const map = WasmGPU.color.map.coolwarm();
console.log(map === WasmGPU.color.map.builtin("coolwarm")); // true
console.log(map.sampleCPU(0.5, "srgb"));
```

## See Also
- [WasmGPU.color](./wasmgpu-color.md)
- [color.map.fromStops](./color-map-fromstops.md)
- [color.palette.builtin](./color-palette-builtin.md)
- [colormap#sampleCPU](./colormap-samplecpu.md)
