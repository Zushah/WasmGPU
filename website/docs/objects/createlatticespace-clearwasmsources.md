# createLatticeSpace#clearWasmSources

## Summary

`createLatticeSpace#clearWasmSources()` detaches the borrowed data and mask views without freeing their WebAssembly allocations. The last uploaded GPU buffers remain usable, but later producer changes are not observed until sources are attached again.

## Syntax

```ts
LatticeSpace.clearWasmSources(): void
```

## Notes

To preserve the latest producer writes on the GPU, [refresh the views](./createlatticespace-refreshfromwasm.md) and [upload](./createlatticespace-upload.md) before detaching them.

## See Also

- [createLatticeSpace#refreshFromWasm](./createlatticespace-refreshfromwasm.md)
- [createLatticeSpace#destroy](./createlatticespace-destroy.md)
