# createLatticeSpace#dimensionCount

## Summary

createLatticeSpace#dimensionCount reports the lattice rank from construction. Two axes produce quads parallel to the local XY plane at `origin[2]`. Three axes produce box-shaped cells. Use the value to choose the rank of cell-index and draw-range tuples.

## Syntax

```ts
readonly LatticeSpace.dimensionCount: 2 | 3
```

## See Also

- [createLatticeSpace#dimensions](./createlatticespace-dimensions.md)
- [createLatticeSpace#cellCount](./createlatticespace-cellcount.md)
