# createLatticeSpace#dimensions

## Summary

createLatticeSpace#dimensions is the fixed cell shape, `[x, y]` or `[x, y, z]`. Use it to allocate source data or decode flat cell indices. Each axis length is a positive safe integer, and their product fits an unsigned 32-bit index.

## Syntax

```ts
readonly LatticeSpace.dimensions: [number, number] | [number, number, number]
```

## Notes

X varies fastest in linear storage. Treat the shape tuple as read-only. Use [indexRange](./createlatticespace-indexrange.md) to change which part of the grid draws.

## See Also

- [createLatticeSpace#dimensionCount](./createlatticespace-dimensioncount.md)
- [createLatticeSpace#mapCellIndexToLinear](./createlatticespace-mapcellindextolinear.md)
