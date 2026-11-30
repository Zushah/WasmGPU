# createNodeLink#applyScaleStats

## Summary
These methods apply statistics to the node or edge scale transform separately. Each finite minimum or maximum replaces the corresponding domain bound. The clamp bounds are updated when both percentile values are present. The method normalizes the transform, marks uniforms dirty, increments its scale revision, and emits a `scale` visual-change event.

## Syntax
```ts
NodeLink.applyNodeScaleStats(stats: ScaleStatsResult): void
NodeLink.applyEdgeScaleStats(stats: ScaleStatsResult): void

nodeLink.applyNodeScaleStats(stats);
nodeLink.applyEdgeScaleStats(stats);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `stats` | `ScaleStatsResult` | Yes | Statistics result whose `min`, `max`, `percentileMin`, and `percentileMax` can update the node or edge scale transform. |

## Returns
`void` - No return value. The call updates scale-transform state on the nodelink.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#scaleTransform](./createnodelink-scaletransform.md)
- [createNodeLink#setScaleTransform](./createnodelink-setscaletransform.md)
- [createNodeLink#getNodeScaleSourceDescriptor](./createnodelink-getnodescalesourcedescriptor.md)
- [createNodeLink#onVisualChange](./createnodelink-onvisualchange.md)
