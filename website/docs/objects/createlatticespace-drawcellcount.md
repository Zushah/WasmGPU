# createLatticeSpace#drawCellCount

## Summary

createLatticeSpace#drawCellCount reports the number of candidate cells in the current half-open draw range. It multiplies `max[axis] - min[axis]` over the axes, so it can differ from the total grid size.

## Syntax

```ts
readonly LatticeSpace.drawCellCount: number
```

## Notes

Use it to size work over the current draw range. It counts candidates before mask, scalar-range, and visibility filtering.

## See Also

- [createLatticeSpace#cellCount](./createlatticespace-cellcount.md)
- [createLatticeSpace#indexRange](./createlatticespace-indexrange.md)
