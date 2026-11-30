# createNodeLink#getUniformBufferSize

This page documents the `NodeLink.getUniformBufferSize` method.

## Summary

createNodeLink#getUniformBufferSize gives the allocation size for the packed node and edge render settings. Use the returned 256 bytes when uploading the 64-float block from [getUniformData](./createnodelink-getuniformdata.md) to a custom pass.

## Syntax
```ts
NodeLink.getUniformBufferSize(): number

const bytes = nodeLink.getUniformBufferSize();
```

## Parameters
This API does not take parameters.

## Returns
`number` - Uniform buffer size in bytes for this nodelink.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#getUniformData](./createnodelink-getuniformdata.md)
- [createNodeLink#dirtyUniforms](./createnodelink-dirtyuniforms.md)
