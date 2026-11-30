# createLatticeSpace#valueRange

## Summary

createLatticeSpace#valueRange optionally restricts scalar rendering to cells whose selected value falls within an inclusive interval. Use it to suppress cells outside a band while leaving the mapping of the remaining values to the colormap unchanged.

## Syntax

```ts
LatticeSpace.valueRange: [number, number] | null
```

## Notes

In scalar color mode, cells whose selected scalar lies below the minimum or above the maximum are discarded. Colormap normalization remains controlled by `scaleTransform`. The default is `null`, which disables the filter. Supply finite endpoints with `min <= max`. Equal endpoints select a single value. The getter returns a copy.

## See Also

- [createLatticeSpace#scaleTransform](./createlatticespace-scaletransform.md)
- [createLatticeSpace#colormap](./createlatticespace-colormap.md)
