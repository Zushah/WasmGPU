# createLatticeSpace#componentCount

## Summary

createLatticeSpace#componentCount is the fixed number of consecutive `f32` values stored for each cell. Use it to compute the first component's element offset as `linearIndex * componentCount`.

## Syntax

```ts
readonly LatticeSpace.componentCount: 1 | 2 | 3 | 4
```

## Notes

The default is one. Direct RGBA rendering requires four components. In scalar mode, [setScaleTransform](./createlatticespace-setscaletransform.md) chooses a component or magnitude from the stored values.

## See Also

- [createLatticeSpace#colorMode](./createlatticespace-colormode.md)
- [createLatticeSpace#setData](./createlatticespace-setdata.md)
