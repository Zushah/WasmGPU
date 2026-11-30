# createLatticeSpace#updateMask

## Summary

createLatticeSpace#updateMask patches a consecutive span of a retained mask installed with `setMask`. Use it to activate or hide cells in a subrange before the next upload.

## Syntax

```ts
LatticeSpace.updateMask(mask: Uint32Array, startCell?: number): void
lattice.updateMask(new Uint32Array([0]), 1);
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `mask` | `Uint32Array` | Yes | One value per changed cell. Zero disables a cell and any nonzero value enables it. |
| `startCell` | `number` | No | First linear cell index. Defaults to `0`. Must be a nonnegative integer, with `startCell + mask.length <= cellCount`. |

## Notes

The call throws without a retained CPU mask. Set `keepCPUData: true` to keep the mask across uploads. When a Wasm mask view is attached, the uploader reads that view even if a retained CPU snapshot was patched. Update the producer's memory and call [refreshWasmMask](./createlatticespace-setmask.md#syntax) in that case. For an in-place GPU write, call [markMaskDirty](./createlatticespace-markmaskdirty.md).

## See Also

- [createLatticeSpace#setMask](./createlatticespace-setmask.md)
- [createLatticeSpace#markMaskDirty](./createlatticespace-markmaskdirty.md)
