# createLatticeSpace#hasMask

## Summary

createLatticeSpace#hasMask reports whether a cell-activity mask exists as a CPU array, Wasm view or GPU buffer. A zero mask value makes a cell inactive, and any nonzero value makes it eligible to draw.

## Syntax

```ts
readonly LatticeSpace.hasMask: boolean
```

## Notes

This can be true before GPU upload. Clear the active mask with [setMaskBuffer(null)](./createlatticespace-setmaskbuffer.md) to make all cells eligible for further visibility checks.

## See Also

- [createLatticeSpace#setMask](./createlatticespace-setmask.md)
- [createLatticeSpace#maskBuffer](./createlatticespace-maskbuffer.md)
