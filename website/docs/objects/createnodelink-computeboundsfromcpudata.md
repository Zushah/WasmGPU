# createNodeLink#computeBoundsFromCPUData

## Summary
`createNodeLink#computeBoundsFromCPUData` finds the local box of node positions and uses its midpoint and the farthest node to compute a bounding sphere. [getLocalBounds](./createnodelink-getlocalbounds.md) returns that sphere and its enclosing box. It is a no-op without CPU positions or nodes. Node radii, node size, and edge thickness are not included, and a successful explicit call replaces previously explicit bounds with computed bounds.

## Syntax
```ts
NodeLink.computeBoundsFromCPUData(): void

nodeLink.computeBoundsFromCPUData();
```

## Returns
`void` - No return value. The call recomputes local bounds when CPU node positions are available.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#getLocalBounds](./createnodelink-getlocalbounds.md)
- [createNodeLink#getWorldBounds](./createnodelink-getworldbounds.md)
- [createNodeLink#getBounds](./createnodelink-getbounds.md)
- [createScene#getBounds](../world/createscene-getbounds.md)
