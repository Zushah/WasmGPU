# createNodeLink#dirtyUniforms

## Summary
`createNodeLink#dirtyUniforms` reports whether the nodelink's uniform-backed render state needs to be refreshed. It starts at `true`. Changes to visual properties, size, opacity, lighting, scale transforms, or colormaps can set this flag.

## Syntax
```ts
NodeLink.dirtyUniforms: boolean

const dirty = nodeLink.dirtyUniforms;
```

## Returns
`boolean` - Whether the nodelink's uniform state is currently marked dirty.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#markUniformsClean](./createnodelink-markuniformsclean.md)
- [createNodeLink#getUniformData](./createnodelink-getuniformdata.md)
- [createNodeLink#onVisualChange](./createnodelink-onvisualchange.md)
