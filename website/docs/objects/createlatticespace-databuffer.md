# createLatticeSpace#dataBuffer

## Summary

createLatticeSpace#dataBuffer exposes GPU storage for packed cell components. Use it to locate the current buffer for GPU-side production or inspection.

## Syntax

```ts
LatticeSpace.dataBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - X-fastest storage with `componentCount` consecutive `f32` lanes per cell. CPU or Wasm data can be present before its first GPU upload, while the property is still `null`.

## Notes

Use [setDataBuffer](./createlatticespace-setdatabuffer.md) to replace storage and choose ownership. After writing the current buffer in place, call [markDataDirty](./createlatticespace-markdatadirty.md). Re-read the property after a source change because a managed upload can replace the buffer.

## See Also

- [createLatticeSpace#setDataBuffer](./createlatticespace-setdatabuffer.md)
- [createLatticeSpace#upload](./createlatticespace-upload.md)
