# createLatticeSpace#markMaskDirty

## Summary

createLatticeSpace#markMaskDirty tells the renderer that the current GPU mask's contents changed. Call it after writing an external mask in place so cached occlusion work can see the new active cells.

## Syntax

```ts
LatticeSpace.markMaskDirty(): void
```

## Notes

This method requires an existing `maskBuffer`. CPU and WebAssembly mask sources establish dirty upload state through their setters and refresh methods.

## See Also

- [createLatticeSpace#upload](./createlatticespace-upload.md)
- [createLatticeSpace#setMask](./createlatticespace-setmask.md)
