# colormap#getGPUResources

## Summary
colormap#getGPUResources returns the one-dimensional texture view and sampler used for GPU lookup. CPU-backed colormaps return a stable resource pair for each `GPUDevice`; external colormaps return their borrowed view and sampler and require the device used at construction.

## Syntax
```ts
Colormap.getGPUResources(device: GPUDevice, queue: GPUQueue): ColormapGPUResources
const result = colormap.getGPUResources(device, queue);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `device` | `GPUDevice` | Yes | Device that owns or will own the returned texture view and sampler. |
| `queue` | `GPUQueue` | Yes | Queue used to upload a CPU-backed lookup table when first needed. |

## Returns
`ColormapGPUResources` - Texture (or `null` for an external view), view, sampler, width, and filter.

## Type Details
```ts
type ColormapGPUResources = {
    texture: GPUTexture | null;
    view: GPUTextureView;
    sampler: GPUSampler;
    width: number;
    filter: ColormapFilter;
};
```

A CPU-derived map uploads an `rgba8unorm-srgb` texture whose RGB samples decode to linear space. Reuse the returned resources and leave the cached texture live. For a map over a caller texture, retain the original resource and destroy it when it is no longer in use.

## See Also
- [color.map.fromGPUTextureView](./color-map-fromgputextureview.md)
- [colormap#filter](./colormap-filter.md)
- [colormap#width](./colormap-width.md)
