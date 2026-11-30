# createLatticeSpace#mapLinearIndexToCell

## Summary

createLatticeSpace#mapLinearIndexToCell decodes a flat storage or pick index into zero-based coordinates in the full grid. It works independently of the active draw range and mask.

## Syntax

```ts
LatticeSpace.mapLinearIndexToCell(index: number): LatticeSpaceIndex | null
```

## Returns

`LatticeSpaceIndex | null` - The decoded index, or `null` when the linear index is outside `[0, cellCount)`.

## See Also

- [createLatticeSpace#mapCellIndexToLinear](./createlatticespace-mapcellindextolinear.md)
- [createLatticeSpace#dimensions](./createlatticespace-dimensions.md)
