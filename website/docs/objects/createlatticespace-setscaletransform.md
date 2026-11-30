# createLatticeSpace#setScaleTransform

## Summary

`createLatticeSpace#setScaleTransform()` replaces the scalar mapping used by scalar color mode.
The descriptor is normalized to the lattice's packed component layout, then uniforms are marked dirty and scale-change listeners are notified; cell data is not rewritten.

## Syntax

```ts
LatticeSpace.setScaleTransform(transform: ScaleTransformDescriptor | ScaleTransform): void
```

## Notes

The lattice forces `stride` to its own `componentCount` and `offset` to `0`. By default the transform considers all cell components and selects component `0`. The normalized component count must fit the cell record, and the component index must address a component in it.

## See Also

- [createLatticeSpace#scaleTransform](./createlatticespace-scaletransform.md)
- [createLatticeSpace#applyScaleStats](./createlatticespace-applyscalestats.md)
