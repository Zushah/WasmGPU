# createLatticeSpace#cellScale

## Summary

createLatticeSpace#cellScale sets cell size as a fraction of the center-to-center spacing on each axis. Use values below one to expose gaps while leaving cell centers and their indices in place.

## Syntax

```ts
LatticeSpace.cellScale: [number, number, number]
latticeSpace.cellScale = 0.9;
```

## Notes

The default is one. Assign a scalar to set all three components, or supply an axis-specific tuple. Each component must be finite and in `(0, 1]`. The getter returns a copy of the normalized tuple. The third component has no effect on the size of a 2D quad.

## See Also

- [createLatticeSpace#spacing](./createlatticespace-spacing.md)
- [createLatticeSpace#getLocalBounds](./createlatticespace-getlocalbounds.md)
