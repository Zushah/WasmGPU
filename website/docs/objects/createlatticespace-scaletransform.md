# createLatticeSpace#scaleTransform

## Summary

createLatticeSpace#scaleTransform returns a copy of the normalized settings that select a cell value and map it onto the colormap. The lattice derives packed stride and offset from its cell layout.

## Syntax

```ts
readonly LatticeSpace.scaleTransform: ScaleTransform
```

## Notes

Pass edited settings to [setScaleTransform](./createlatticespace-setscaletransform.md) to apply them and notify visual listeners. The optional [valueRange](./createlatticespace-valuerange.md) separately controls whether a scalar cell is drawn.

## See Also

- [createLatticeSpace#setScaleTransform](./createlatticespace-setscaletransform.md)
- [createLatticeSpace#applyScaleStats](./createlatticespace-applyscalestats.md)
