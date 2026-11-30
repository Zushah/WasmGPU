# createLatticeSpace#getWorldBounds

## Summary

createLatticeSpace#getWorldBounds computes bounds of the clipped lattice after applying its world matrix, including inherited transforms. Use it to frame a lattice whose position, rotation or scale differs from its local coordinates.

## Syntax

```ts
LatticeSpace.getWorldBounds(): Bounds3
```

## Returns

`Bounds3` - World-space axis-aligned box and bounding sphere. The box encloses the transformed local box. Both bounds describe the geometric extents of the draw range, regardless of cell activity.

## See Also

- [createLatticeSpace#getLocalBounds](./createlatticespace-getlocalbounds.md)
- [createLatticeSpace#transform](./createlatticespace-transform.md)
