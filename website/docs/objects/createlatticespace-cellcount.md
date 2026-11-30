# createLatticeSpace#cellCount

## Summary

createLatticeSpace#cellCount is the total number of cells in the allocated grid, computed by multiplying the dimensions at construction. Use it to size a full data array or mask even when drawing a smaller index range.

## Syntax

```ts
readonly LatticeSpace.cellCount: number
```

## Notes

The count is validated as a positive safe integer that fits an unsigned 32-bit index. Cell data needs `cellCount * componentCount` floats and a mask needs `cellCount` unsigned integers.

## See Also

- [createLatticeSpace#dimensions](./createlatticespace-dimensions.md)
- [createLatticeSpace#drawCellCount](./createlatticespace-drawcellcount.md)
