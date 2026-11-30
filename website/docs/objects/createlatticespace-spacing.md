# createLatticeSpace#spacing

## Summary

createLatticeSpace#spacing sets the center-to-center distances between cells in local coordinates. The default is `[1, 1, 1]`. Adjust each axis independently when the source grid represents anisotropic samples.

## Syntax

```ts
LatticeSpace.spacing: [number, number, number]
```

## Notes

Every component must be finite and positive. Assign a new tuple to change spacing. The getter returns a copy. The third component affects 3D cell placement, while 2D cells stay at the origin's local Z coordinate.

## See Also

- [createLatticeSpace#origin](./createlatticespace-origin.md)
- [createLatticeSpace#cellScale](./createlatticespace-cellscale.md)
