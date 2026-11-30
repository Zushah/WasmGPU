# createNodeLink#getBounds

## Summary

createNodeLink#getBounds gives the graph's world-space extent for camera framing and scene bounds aggregation. It delegates to [getWorldBounds](./createnodelink-getworldbounds.md).

## Syntax
```ts
NodeLink.getBounds(): Bounds3

const bounds = nodeLink.getBounds();
```

## Returns

`Bounds3` - Bounds in world coordinates. When a graph has nodes but their extents are unknown, the result is empty and partial.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#getLocalBounds](./createnodelink-getlocalbounds.md)
- [createNodeLink#getWorldBounds](./createnodelink-getworldbounds.md)
- [createScene#getBounds](../world/createscene-getbounds.md)
