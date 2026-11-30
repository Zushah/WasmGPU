# colormap#width

## Summary
colormap#width is the number of RGBA samples in the one-dimensional lookup table. It equals the palette length for palette maps and the configured resolution for stop-based maps. For an external view it is supplied by the caller.

## Syntax
```ts
Colormap.width: number
const value = colormap.width;
```

## Returns
`number` - Lookup-table sample count.

## See Also
- [colormap#canSampleCPU](./colormap-cansamplecpu.md)
- [colormap#filter](./colormap-filter.md)
- [colormap#getGPUResources](./colormap-getgpuresources.md)
- [colormap#getLUT](./colormap-getlut.md)
- [colormap#sampleCPU](./colormap-samplecpu.md)
