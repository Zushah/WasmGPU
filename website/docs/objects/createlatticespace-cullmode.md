# createLatticeSpace#cullMode

## Summary

createLatticeSpace#cullMode selects which cell faces the renderer discards for a 3D lattice. The default is `CullMode.Back`. Drawing both sides can be useful for transparent cells.

## Syntax

```ts
LatticeSpace.cullMode: CullMode
```

## Notes

2D quads render with face culling disabled. This property affects the 3D pipeline.

## See Also

- [createLatticeSpace#blendMode](./createlatticespace-blendmode.md)
- [createLatticeSpace#depthTest](./createlatticespace-depthtest.md)
