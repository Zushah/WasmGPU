# createLatticeSpace#mapCellIndexToLinear

## Summary

createLatticeSpace#mapCellIndexToLinear converts a full-grid cell coordinate to the flat X-fastest index used by data and mask buffers. Multiply it by `componentCount` for the first value in a packed cell record.

## Syntax

```ts
LatticeSpace.mapCellIndexToLinear(index: ReadonlyArray<number>): number
```

## Returns

`number` - The zero-based linear cell index.

## Notes

The coordinate must have the same rank as `dimensions`. Each component must be an integer in `[0, dimensions[axis])`, or the method throws.

## See Also

- [createLatticeSpace#mapLinearIndexToCell](./createlatticespace-maplinearindextocell.md)
- [createLatticeSpace#getCellRecord](./createlatticespace-getcellrecord.md)
