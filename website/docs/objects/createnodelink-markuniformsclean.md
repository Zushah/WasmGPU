# createNodeLink#markUniformsClean

## Summary
createNodeLink#markUniformsClean clears the uniform dirty flag. The renderer clears it after writing [getUniformData](./createnodelink-getuniformdata.md) to the GPU. In a custom pass, clear it after writing the current snapshot so pending changes reach the GPU.

## Syntax
```ts
NodeLink.markUniformsClean(): void

nodeLink.markUniformsClean();
```

## Returns
`void` - No return value. The call clears the uniform dirty flag on this nodelink.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#dirtyUniforms](./createnodelink-dirtyuniforms.md)
- [createNodeLink#getUniformData](./createnodelink-getuniformdata.md)
- [createNodeLink#onVisualChange](./createnodelink-onvisualchange.md)
