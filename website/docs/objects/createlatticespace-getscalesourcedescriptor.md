# createLatticeSpace#getScaleSourceDescriptor

## Summary

createLatticeSpace#getScaleSourceDescriptor describes GPU storage and scalar extraction for statistics across the full grid. Call [upload](./createlatticespace-upload.md) first if cell data is pending on the CPU or in WebAssembly. The descriptor uses the current data revision unless you provide an override.

## Syntax

```ts
LatticeSpace.getScaleSourceDescriptor(revision?: number): ScaleSourceDescriptor | null
const source = lattice.getScaleSourceDescriptor();
```

## Returns

`ScaleSourceDescriptor | null` - A GPU source descriptor, or `null` when no data buffer exists, the cell count is zero, or solid-color mode is active.

## See Also

- [createLatticeSpace#applyScaleStats](./createlatticespace-applyscalestats.md)
- [createLatticeSpace#setData](./createlatticespace-setdata.md)
- [createLatticeSpace#markDataDirty](./createlatticespace-markdatadirty.md)
