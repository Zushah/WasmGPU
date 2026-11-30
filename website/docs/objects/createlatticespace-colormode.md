# createLatticeSpace#colorMode

## Summary

createLatticeSpace#colorMode determines where a cell's color comes from. The default `"scalar"` maps a selected component or magnitude through the scale transform and colormap. Use `"rgba"` for packed per-cell colors or `"solid"` to color the entire grid from one tuple.

## Syntax

```ts
LatticeSpace.colorMode: "scalar" | "rgba" | "solid"
```

## Notes

Setting `"rgba"` requires `componentCount === 4`. A solid lattice can render without a cell-data buffer. The index range and activity mask still apply in solid mode. Changing the mode marks uniforms dirty and emits a `"visual"` event.

## See Also

- [createLatticeSpace#colorSpace](./createlatticespace-colorspace.md)
- [createLatticeSpace#solidColor](./createlatticespace-solidcolor.md)
