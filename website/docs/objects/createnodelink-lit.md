# createNodeLink#lit

## Summary
createNodeLink#lit controls scene lighting for solid nodes and cylindrical edges. It defaults to `false`. Points and lines use their color without lighting.

## Syntax
```ts
NodeLink.lit: boolean

const value = nodeLink.lit;
nodeLink.lit = true;
```

## Returns
`boolean` - Whether this nodelink currently renders with lighting enabled.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#nodeGeometryMode](./createnodelink-nodegeometrymode.md)
- [createNodeLink#opacity](./createnodelink-opacity.md)
- [createScene#lights](../world/createscene-lights.md)
