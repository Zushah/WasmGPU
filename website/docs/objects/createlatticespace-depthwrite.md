# createLatticeSpace#depthWrite

## Summary

createLatticeSpace#depthWrite controls whether rendered cells update the depth buffer. It defaults to `true`. For translucent cells that should remain visible behind each other, set it to `false` while keeping depth tests against opaque geometry enabled.

## Syntax

```ts
LatticeSpace.depthWrite: boolean
```

## See Also

- [createLatticeSpace#depthTest](./createlatticespace-depthtest.md)
- [createLatticeSpace#blendMode](./createlatticespace-blendmode.md)
