# createNodeLink#opacity

## Summary
createNodeLink#opacity multiplies the alpha of both nodes and edges. It defaults to `1`, and assignment clamps it to `[0, 1]`.

## Syntax
```ts
NodeLink.opacity: number

const value = nodeLink.opacity;
nodeLink.opacity = 0.5;
```

## Returns
`number` - Current object-level opacity multiplier.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#lit](./createnodelink-lit.md)
- [createNodeLink#nodeSize](./createnodelink-nodesize.md)
- [createNodeLink#onVisualChange](./createnodelink-onvisualchange.md)
