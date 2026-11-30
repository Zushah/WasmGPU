# createLatticeSpace#depthTest

## Summary

createLatticeSpace#depthTest controls whether cell fragments must be nearer than the stored depth. It defaults to `true`. Assign `false` to allow fragments through regardless of stored depth.

## Syntax

```ts
LatticeSpace.depthTest: boolean
```

## Notes

Depth writes are controlled independently by [depthWrite](./createlatticespace-depthwrite.md).

## See Also

- [createLatticeSpace#depthWrite](./createlatticespace-depthwrite.md)
- [createLatticeSpace#cullMode](./createlatticespace-cullmode.md)
