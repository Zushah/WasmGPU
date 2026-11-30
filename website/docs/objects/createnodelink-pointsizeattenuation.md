# createNodeLink#pointSizeAttenuation

## Summary
createNodeLink#pointSizeAttenuation scales point-mode node size by distance. It defaults to `1`. A positive value multiplies the base diameter by the factor divided by the camera distance before applying the size clamps. Assign zero for a fixed base diameter. Negative values clamp to zero.

## Syntax
```ts
NodeLink.pointSizeAttenuation: number

const value = nodeLink.pointSizeAttenuation;
nodeLink.pointSizeAttenuation = 4;
```

## Returns
`number` - Current distance-attenuation factor for point-mode nodes.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#nodeGeometryMode](./createnodelink-nodegeometrymode.md)
- [createNodeLink#minPointSize](./createnodelink-minpointsize.md)
- [createNodeLink#maxPointSize](./createnodelink-maxpointsize.md)
