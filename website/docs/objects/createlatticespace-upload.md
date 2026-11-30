# createLatticeSpace#upload

## Summary

createLatticeSpace#upload copies pending cell data and masks from CPU or WebAssembly memory into owned GPU buffers. The renderer uploads dirty channels as needed. Call this method directly when another GPU operation needs the buffers before rendering.

## Syntax

```ts
LatticeSpace.upload(device: GPUDevice, queue: GPUQueue): void
lattice.upload(device, queue);
```

## Notes

Object-managed storage buffers grow when required and are reused when capacity is sufficient. Attached WebAssembly views are refreshed immediately before copying. Upload never frees borrowed memory; CPU snapshots are discarded unless retention is enabled. External GPU buffers do not need upload; after writing them directly, call the appropriate `mark*Dirty()` method to advance revisions.

## See Also

- [createLatticeSpace#markDataDirty](./createlatticespace-markdatadirty.md)
- [createLatticeSpace#markMaskDirty](./createlatticespace-markmaskdirty.md)
