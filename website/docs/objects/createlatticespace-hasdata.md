# createLatticeSpace#hasData

## Summary

createLatticeSpace#hasData reports whether any CPU array, Wasm view or GPU buffer can supply cell values. It can be true before GPU storage exists.

## Syntax

```ts
readonly LatticeSpace.hasData: boolean
```

## Notes

Check [dataBuffer](./createlatticespace-databuffer.md) when a GPU pass needs a buffer handle. A solid-color lattice can draw even when `hasData` is false.

## See Also

- [createLatticeSpace#setData](./createlatticespace-setdata.md)
- [createLatticeSpace#dataBuffer](./createlatticespace-databuffer.md)
