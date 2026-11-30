# createNodeLink#dropCPUData

## Summary
createNodeLink#dropCPUData releases the CPU node and edge arrays. Upload pending CPU data first if the graph still needs it for rendering. Already uploaded buffers can still draw the graph, while record getters return `null` until corresponding CPU data is supplied again.

## Syntax
```ts
NodeLink.dropCPUData(): void

nodeLink.dropCPUData();
```

## Returns
`void`

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#getNodeRecord](./createnodelink-getnoderecord.md)
- [createNodeLink#upload](./createnodelink-upload.md)
- [WasmGPU.pick](../interact/wasmgpu-pick.md)
