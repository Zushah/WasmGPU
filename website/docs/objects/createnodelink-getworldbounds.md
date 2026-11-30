# createNodeLink#getWorldBounds

## Summary

createNodeLink#getWorldBounds applies the graph's world matrix to its local bounds. Use this after moving, scaling or parenting the graph. Supply explicit local bounds if framing needs to account for visual extents such as node size and edge thickness.

## Syntax
```ts
NodeLink.getWorldBounds(): Bounds3

const bounds = nodeLink.getWorldBounds();
```

## Returns
`Bounds3` - World-space sphere and axis-aligned box derived by transforming the local bounds. The result preserves the local empty and partial flags.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#getLocalBounds](./createnodelink-getlocalbounds.md)
- [createNodeLink#getBounds](./createnodelink-getbounds.md)
- [createScene#getBounds](../world/createscene-getbounds.md)
