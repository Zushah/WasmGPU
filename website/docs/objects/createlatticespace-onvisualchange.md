# createLatticeSpace#onVisualChange

## Summary

createLatticeSpace#onVisualChange subscribes to explicit changes to the color mode, colormap or scale transform. Use it to refresh a legend or another presentation of those settings. Keep the returned unsubscribe callback for cleanup.

## Syntax

```ts
LatticeSpace.onVisualChange(listener: (kind: "scale" | "colormap" | "visual") => void): () => void
```

## Returns

`() => void` - An unsubscribe function.

## Notes

`setScaleTransform()` and `applyScaleStats()` emit `"scale"`; assigning `colormap` emits `"colormap"`; and changing `colorMode` emits `"visual"`. Other mutable appearance and layout properties do not invoke this listener. Listener exceptions are ignored.

## See Also

- [createLatticeSpace#setScaleTransform](./createlatticespace-setscaletransform.md)
- [createLatticeSpace#colormap](./createlatticespace-colormap.md)
