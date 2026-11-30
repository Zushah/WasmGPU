# createLatticeSpace#getCellRecord

## Summary

createLatticeSpace#getCellRecord describes one cell by its flat X-fastest index. Use it to turn an index from a pick into local coordinates and inspect retained cell values. GPU-only data remains on the device.

## Syntax

```ts
LatticeSpace.getCellRecord(index: number): {
    index: LatticeSpaceIndex;
    center: [number, number, number];
    values: number[];
    scalar: number | null;
    color: Color4 | null;
    active: boolean;
} | null
const record = lattice.getCellRecord(index);
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `number` | Yes | Zero-based linear index with X varying fastest. |

## Returns

`object | null` - Cell coordinates, local-space center, retained values, derived scalar, optional RGBA color, and activity. Returns `null` for an index outside the integer range `[0, cellCount)`.

## Notes

The grid coordinates and center are available without retained CPU data. Without retained values, `values` is empty and `scalar` and `color` are `null`. With retained values, `scalar` is the selected component or magnitude before applying the scale mapping. In `"rgba"` mode, `color` contains the stored components in the configured [color space](./createlatticespace-colorspace.md).

`active` reads the retained CPU mask and defaults to `true` if that mask is unavailable. A GPU-only mask, the index range and scalar range can still exclude a cell from drawing.

## See Also

- [createLatticeSpace#dropCPUData](./createlatticespace-dropcpudata.md)
- [createLatticeSpace#mapLinearIndexToCell](./createlatticespace-maplinearindextocell.md)
