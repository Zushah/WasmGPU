# createLatticeSpace#updateData

## Summary

createLatticeSpace#updateData patches a consecutive span of retained data installed with `setData`. The next upload sends the patched records to the GPU. Supply all packed components for each changed cell.

## Syntax

```ts
LatticeSpace.updateData(data: Float32Array, startCell?: number): void
lattice.updateData(packedRecords, startCell);
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | `Float32Array` | Yes | Consecutive cell records in X-fastest order. The length must be a multiple of `componentCount`. |
| `startCell` | `number` | No | First flat cell index. Defaults to `0`. Must be a nonnegative integer, and the replacement range must fit within `cellCount`. |

## Notes

The call throws without retained CPU data. Set `keepCPUData: true` to keep CPU records across uploads. When a Wasm data view is attached, the uploader reads that view even if a retained CPU snapshot was patched. Update the producer's memory and call [refreshWasmData](./createlatticespace-setdata.md#syntax) in that case.

## See Also

- [createLatticeSpace#setData](./createlatticespace-setdata.md)
- [createLatticeSpace#markDataDirty](./createlatticespace-markdatadirty.md)
