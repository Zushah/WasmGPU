# createNodeLink#nodeSolidColor

## Summary
The `nodeSolidColor` and `edgeSolidColor` properties store linear RGBA colors used when the matching color mode is `"solid"`. Their defaults are `[1, 1, 1, 1]` and `[0.8, 0.8, 0.8, 1]`, respectively. The two colors are independent, so a nodelink can render nodes and edges with different fixed colors.

## Syntax
```ts
NodeLink.nodeSolidColor: [number, number, number, number]
NodeLink.edgeSolidColor: [number, number, number, number]

const nodeColor = nodeLink.nodeSolidColor;
const edgeColor = nodeLink.edgeSolidColor;
```

## Returns
`[number, number, number, number]` - A copy of the current linear RGBA tuple. Assign a tuple to change the color. The setter copies its four components.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#nodeColorMode](./createnodelink-nodecolormode.md)
- [createNodeLink#nodeColormap](./createnodelink-nodecolormap.md)
- [createNodeLink#getUniformData](./createnodelink-getuniformdata.md)
