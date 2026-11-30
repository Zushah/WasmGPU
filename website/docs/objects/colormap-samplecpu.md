# colormap#sampleCPU

## Summary
colormap#sampleCPU decodes the stored sRGB texels and samples using the colormap's filter. It throws when `canSampleCPU` is `false`.

## Syntax
```ts
Colormap.sampleCPU(t: number, colorSpace?: ColormapColorSpace): Color4
const result = colormap.sampleCPU(t);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `t` | `number` | Yes | Normalized sample coordinate, clamped to `[0, 1]`. NaN is treated as zero. |
| `colorSpace` | `ColormapColorSpace` | No | Defaults to `"linear"`. Use `"srgb"` for display values such as CSS. |

## Returns
`Color4` - Normalized RGBA in the requested color space. Alpha stays linear.

## Type Details
### Color4

```ts
type Color4 = [number, number, number, number];
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const colormap = wgpu.color.map.viridis();
const t = 0.5;
const result = colormap.sampleCPU(t);
console.log(result);
```

## Notes
With nearest filtering the index is `min(width - 1, floor(t * width))`. Linear filtering interpolates adjacent decoded RGB values and linear alpha around texel centers. The first and last centers lie at `0.5 / width` and `1 - 0.5 / width`. Both filters clamp to the edge texels.

## See Also
- [colormap#canSampleCPU](./colormap-cansamplecpu.md)
- [colormap#filter](./colormap-filter.md)
- [colormap#getGPUResources](./colormap-getgpuresources.md)
- [colormap#getLUT](./colormap-getlut.md)
- [colormap#width](./colormap-width.md)
