# createNodeLink#minPointSize

## Summary
createNodeLink#minPointSize sets the minimum diameter in pixels for point-mode nodes. It defaults to `1`. Assigning a negative value stores zero. Raising the minimum above the current maximum also raises the maximum.

## Syntax
```ts
NodeLink.minPointSize: number

const value = nodeLink.minPointSize;
nodeLink.minPointSize = 2;
```

## Returns
`number` - Current minimum point size for point-mode nodes.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#nodeGeometryMode](./createnodelink-nodegeometrymode.md)
- [createNodeLink#maxPointSize](./createnodelink-maxpointsize.md)
- [createNodeLink#pointSizeAttenuation](./createnodelink-pointsizeattenuation.md)
