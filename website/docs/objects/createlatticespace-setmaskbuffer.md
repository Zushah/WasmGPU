# createLatticeSpace#setMaskBuffer

## Summary

createLatticeSpace#setMaskBuffer replaces the cell activity source with a GPU buffer. Pass `null` to clear the mask. Setting the buffer clears that channel's CPU and WebAssembly sources.

## Syntax

```ts
LatticeSpace.setMaskBuffer(buffer: GPUBuffer | null, options?: { ownBuffer?: boolean }): void
```

## Notes

Supply a live buffer from the rendering device with `GPUBufferUsage.STORAGE` and at least `cellCount * 4` bytes. The setter checks capacity. Buffers are borrowed by default. Pass `{ ownBuffer: true }` to transfer destruction responsibility to the lattice. After writing the installed buffer in place, call [markMaskDirty](./createlatticespace-markmaskdirty.md).

## See Also

- [createLatticeSpace#maskBuffer](./createlatticespace-maskbuffer.md)
- [createLatticeSpace#setMask](./createlatticespace-setmask.md)
