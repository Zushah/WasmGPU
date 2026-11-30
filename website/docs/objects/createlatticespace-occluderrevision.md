# createLatticeSpace#occluderRevision

## Summary

createLatticeSpace#occluderRevision is an opaque number used by the renderer to detect changes that can affect cached opaque coverage. Data and mask revisions, draw range and cell placement contribute to it.

## Syntax

```ts
readonly LatticeSpace.occluderRevision: number
```

## Notes

Use the source setters or the dirty-marking methods to report changes. Treat the revision as a runtime comparison token.

## See Also

- [createLatticeSpace#indexRange](./createlatticespace-indexrange.md)
- [createLatticeSpace#cellScale](./createlatticespace-cellscale.md)
