# createLatticeSpace#blendMode

## Summary

createLatticeSpace#blendMode selects how a cell's output combines with the color already in the framebuffer. The default is `BlendMode.Opaque`. Select `BlendMode.Transparent` to make cell alpha participate in blending.

## Syntax

```ts
LatticeSpace.blendMode: BlendMode
```

## Notes

Transparent 3D lattices sort visible cell centers by camera depth. When overlapping translucent cells should remain visible, configure [depthWrite](./createlatticespace-depthwrite.md) separately.

## See Also

- [createLatticeSpace#depthWrite](./createlatticespace-depthwrite.md)
- [createLatticeSpace#occluderRevision](./createlatticespace-occluderrevision.md)
