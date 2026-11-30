# colormap#canSampleCPU

## Summary
colormap#canSampleCPU is `true` when the colormap retains a CPU-side RGBA8 lookup table. It is `false` for maps created from an external GPU texture view. For those maps, `sampleCPU()`, `getLUT()` and `reversed()` throw.

## Syntax
```ts
Colormap.canSampleCPU: boolean
const value = colormap.canSampleCPU;
```

## Returns
`boolean` - Whether CPU lookup-table access and sampling are available.

## See Also
- [colormap#filter](./colormap-filter.md)
- [colormap#getGPUResources](./colormap-getgpuresources.md)
- [colormap#getLUT](./colormap-getlut.md)
- [colormap#sampleCPU](./colormap-samplecpu.md)
- [colormap#width](./colormap-width.md)
