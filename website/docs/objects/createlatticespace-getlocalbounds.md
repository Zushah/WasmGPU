# createLatticeSpace#getLocalBounds

## Summary

createLatticeSpace#getLocalBounds computes an analytic box and sphere around the selected cells in lattice-local coordinates. Use it when consuming the grid before applying scene transforms.

## Syntax

```ts
LatticeSpace.getLocalBounds(): Bounds3
const bounds = lattice.getLocalBounds();
```

## Returns

`Bounds3` - Local box and enclosing sphere for the index range, regardless of cell values or activity. The box extends half a scaled cell beyond the first and last centers on each spatial axis. A 2D lattice has zero local Z extent at `origin[2]`.

## See Also

- [createLatticeSpace#indexRange](./createlatticespace-indexrange.md)
- [createLatticeSpace#getWorldBounds](./createlatticespace-getworldbounds.md)
