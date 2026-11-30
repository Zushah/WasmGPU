# createLatticeSpace#colormap

## Summary

createLatticeSpace#colormap selects the gradient used to render scalar cells. Assign a built-in name or a map from [color.map.fromStops](./color-map-fromstops.md). The default is `"viridis"`.

## Syntax

```ts
LatticeSpace.colormap: LatticeSpaceColormap | Colormap
```

## Notes

Assignment invalidates the renderer's bind-group key and emits a `"colormap"` visual-change event. The assigned map is borrowed. Adjust [scaleTransform](./createlatticespace-scaletransform.md) to change how values map to the gradient.

## See Also
- [color.map.fromStops](./color-map-fromstops.md)

- [createLatticeSpace#getColormapForBinding](./createlatticespace-getcolormapforbinding.md)
