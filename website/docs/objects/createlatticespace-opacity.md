# createLatticeSpace#opacity

## Summary

createLatticeSpace#opacity scales the alpha of rendered cells in any color mode. The default is `1`. Use it with transparent blending to fade an entire grid without editing its source data or colormap.

## Syntax

```ts
LatticeSpace.opacity: number
```

## Notes

Assignment requires a finite number. The renderer clamps the multiplier to `[0, 1]` when building the uniform data, while the getter returns the assigned value.

## See Also

- [createLatticeSpace#blendMode](./createlatticespace-blendmode.md)
- [createLatticeSpace#dirtyUniforms](./createlatticespace-dirtyuniforms.md)
