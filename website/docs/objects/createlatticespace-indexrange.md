# createLatticeSpace#indexRange

## Summary

createLatticeSpace#indexRange selects a rectangular subrange of the grid for drawing. Each minimum is inclusive, and each maximum is exclusive. Use it to view a slice of a large grid while preserving the original X-fastest indices and backing storage.

## Syntax

```ts
LatticeSpace.indexRange: { min: LatticeSpaceIndex; max: LatticeSpaceIndex }
```

## Notes

The default spans the full grid. Supply integer bounds with the same rank as `dimensions` and `0 <= min[axis] < max[axis] <= dimensions[axis]` on each axis. The getter returns copies.

## See Also

- [createLatticeSpace#drawCellCount](./createlatticespace-drawcellcount.md)
- [createLatticeSpace#getLocalBounds](./createlatticespace-getlocalbounds.md)
