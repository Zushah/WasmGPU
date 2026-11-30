# createLatticeSpace#setDataBuffer

## Summary

createLatticeSpace#setDataBuffer replaces the packed cell data source with a GPU buffer. Setting the buffer clears that channel's CPU and WebAssembly sources.

## Syntax

```ts
LatticeSpace.setDataBuffer(buffer: GPUBuffer, options?: { ownBuffer?: boolean }): void
```

## Notes

Supply a live buffer from the rendering device with `GPUBufferUsage.STORAGE` and at least `cellCount * componentCount * 4` bytes. The setter checks capacity. Buffers are borrowed by default. Pass `{ ownBuffer: true }` to transfer destruction responsibility to the lattice. After writing the installed buffer in place, call [markDataDirty](./createlatticespace-markdatadirty.md).

## See Also

- [createLatticeSpace#dataBuffer](./createlatticespace-databuffer.md)
- [createLatticeSpace#setData](./createlatticespace-setdata.md)
