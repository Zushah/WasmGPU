# createLatticeSpace#origin

## Summary

createLatticeSpace#origin gives the local center of the first cell and defaults to `[0, 0, 0]`. Change it to align the grid to a local coordinate system. Each other center is offset from it by its index times the axis spacing.

## Syntax

```ts
LatticeSpace.origin: [number, number, number]
latticeSpace.origin = [x, y, z];
```

## Notes

Assign a tuple of finite coordinates. The getter returns a copy. Bounds and occlusion coverage use the updated origin.

## See Also

- [createLatticeSpace#spacing](./createlatticespace-spacing.md)
- [createLatticeSpace#getLocalBounds](./createlatticespace-getlocalbounds.md)
