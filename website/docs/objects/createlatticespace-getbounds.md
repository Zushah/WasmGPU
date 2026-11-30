# createLatticeSpace#getBounds

## Summary

createLatticeSpace#getBounds returns the lattice's current world-space bounds for scene framing and other bounds consumers. It delegates to [getWorldBounds](./createlatticespace-getworldbounds.md).

## Syntax

```ts
LatticeSpace.getBounds(): Bounds3
```

## Returns

`Bounds3` - Bounds derived from the clipped grid's origin, spacing and cell extent, transformed by the current world matrix. Masked cells can still contribute to these geometric bounds.

## See Also

- [createLatticeSpace#getWorldBounds](./createlatticespace-getworldbounds.md)
- [createScene#getBounds](../world/createscene-getbounds.md)
