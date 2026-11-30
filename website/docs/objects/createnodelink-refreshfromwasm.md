# createNodeLink#refreshFromWasm

## Summary

`createNodeLink#refreshFromWasm()` refreshes attached node channels first, then edge channels, after producer writes or WebAssembly memory growth. Node and edge counts are independent; all attached channels on the same side must cover the resulting count. Position refresh alone can recompute non-explicit bounds.

## Syntax

```ts
NodeLink.refreshFromWasm(options?: NodeLinkWasmRefreshOptions): void
```

## Notes

Pass `nodeCount` or `edgeCount` to select a prefix on that side. If omitted, the first attached view on each side determines its count from its record length. Nodes check positions, scalars, colors, then radii. Edges check endpoint pairs, scalars, then colors. Later channels on the same side must cover that count.

`keepCPUData` defaults to the current setting, initially `false`. Pass `recomputeBounds: true` to recompute bounds from borrowed node positions while preserving explicit bounds. Every edge endpoint in a borrowed `u32` pair must name an existing node. [Upload](./createnodelink-upload.md) transfers the refreshed records to the GPU.

## See Also

- [createNodeLink#setNodePositions](./createnodelink-setnodepositions.md)
- [createNodeLink#setEdges](./createnodelink-setedges.md)
- [createNodeLink#clearWasmSources](./createnodelink-clearwasmsources.md)
