# createLatticeSpace#markDataDirty

## Summary

createLatticeSpace#markDataDirty tells the engine that a GPU buffer write changed values while preserving the buffer handle. Call it after updating cell data in place so the renderer and scale statistics observe the new data.

## Syntax

```ts
LatticeSpace.markDataDirty(): void
```

## Notes

This method requires an existing `dataBuffer`. It invalidates cached scale and render work that depends on those values. Submit any GPU producer commands before rendering or requesting statistics. It does not copy CPU or WebAssembly data; those source families establish dirty upload state through their setters and refresh methods.

## See Also

- [createLatticeSpace#upload](./createlatticespace-upload.md)
- [createLatticeSpace#getScaleSourceDescriptor](./createlatticespace-getscalesourcedescriptor.md)
