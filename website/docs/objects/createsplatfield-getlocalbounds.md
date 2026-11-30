# createSplatField#getLocalBounds

## Summary

createSplatField#getLocalBounds gives the configured or computed box and sphere before applying the world transform. Use it when building local bounds or choosing an explicit bound for GPU-only data.

## Syntax

```ts
SplatField.getLocalBounds(): Bounds3
```

## Returns

`Bounds3` - Explicit bounds from construction, or bounds derived from the centers and scales. Computed bounds conservatively expand each center by three times its largest absolute scale. When no bound has been set, this method computes one if CPU centers and scales are available. For borrowed WebAssembly views, [refresh with `recomputeBounds: true`](./createsplatfield-refreshfromwasm.md) to calculate the bound without retaining a CPU snapshot. If no bound is available, the result is empty and `partial` is true when splats exist.

## See Also

- [createSplatField#computeBoundsFromCPUData](./createsplatfield-computeboundsfromcpudata.md)
- [createSplatField#getWorldBounds](./createsplatfield-getworldbounds.md)
