# createLatticeSpace#getColormapForBinding

## Summary

createLatticeSpace#getColormapForBinding resolves the configured colormap object for binding or CPU sampling. Built-in names resolve to shared maps. A caller-provided map is returned by reference.

## Syntax

```ts
LatticeSpace.getColormapForBinding(): Colormap
```

## Returns

`Colormap` - The configured map. A GPU-only map can provide binding resources on its original device. Check `canSampleCPU` before using it to draw a CPU-generated legend.

## See Also

- [createLatticeSpace#getColormapKey](./createlatticespace-getcolormapkey.md)
