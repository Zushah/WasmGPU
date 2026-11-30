# createLatticeSpace#dropCPUData

## Summary

`createLatticeSpace#dropCPUData()` releases retained cell and mask arrays without destroying GPU resources or detaching WebAssembly views.

## Syntax

```ts
LatticeSpace.dropCPUData(): void
```

## Notes

Upload pending CPU arrays before dropping them if rendering still needs their contents. [getCellRecord](./createlatticespace-getcellrecord.md) still returns each cell’s coordinates and center. Inspecting its stored values or patching a CPU array requires retaining that array again.

## See Also

- [createLatticeSpace#getCellRecord](./createlatticespace-getcellrecord.md)
- [createLatticeSpace#updateData](./createlatticespace-updatedata.md)
