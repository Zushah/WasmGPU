# createNodeLink#destroy

## Summary
`createNodeLink#destroy` releases the nodelink's stored GPU buffers and clears runtime state. That includes pending writes, listeners, retained CPU records, counts, `ndShape`, and transform state.
Externally supplied node or edge buffers are destroyed only when ownership was transferred with descriptor `ownBuffers: true` or setter option `ownBuffer: true`.
Borrowed external buffers are detached without being destroyed; resources created by the nodelink are released with it.

To destroy an attached object individually, call [scene.remove(object)](../world/createscene-remove.md) first. [Destroying the scene](../world/createscene-destroy.md) destroys the objects it still contains.

## Syntax
```ts
NodeLink.destroy(): void

nodeLink.destroy();
```

## Returns
`void` - No return value. The call destroys this nodelink's runtime state.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#upload](./createnodelink-upload.md)
- [createNodeLink#dropCPUData](./createnodelink-dropcpudata.md)
- [createScene#remove](../world/createscene-remove.md)
