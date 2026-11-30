# createNodeLink#maxPointSize

## Summary
createNodeLink#maxPointSize sets the maximum diameter in pixels for point-mode nodes. It defaults to `32`. Assignment clamps the stored maximum to at least `minPointSize`.

## Syntax
```ts
NodeLink.maxPointSize: number

const value = nodeLink.maxPointSize;
nodeLink.maxPointSize = 24;
```

## Returns
`number` - Current maximum point size for point-mode nodes.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#nodeGeometryMode](./createnodelink-nodegeometrymode.md)
- [createNodeLink#minPointSize](./createnodelink-minpointsize.md)
- [createNodeLink#pointSizeAttenuation](./createnodelink-pointsizeattenuation.md)
