# createLatticeSpace#solidColor

## Summary

createLatticeSpace#solidColor is the linear RGBA tuple used when the lattice is in `"solid"` mode. It defaults to opaque white. Set it to give every eligible cell the same color without supplying cell-value data.

## Syntax

```ts
LatticeSpace.solidColor: [number, number, number, number]
```

## Notes

The getter and setter copy the tuple. The renderer multiplies its alpha by the lattice [opacity](./createlatticespace-opacity.md).

## See Also

- [createLatticeSpace#colorMode](./createlatticespace-colormode.md)
- [createLatticeSpace#opacity](./createlatticespace-opacity.md)
