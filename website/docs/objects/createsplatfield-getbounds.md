# createSplatField#getBounds

## Summary

createSplatField#getBounds is the world-space bounds entry point used by bounds consumers. It delegates to [getWorldBounds](./createsplatfield-getworldbounds.md), making the effect of parenting and world placement visible to scene framing.

## Syntax

```ts
SplatField.getBounds(): Bounds3
```

## Returns

`Bounds3` - Transformed bounds. If splats are present but their bounds are unknown, both `empty` and `partial` are true.

## See Also

- [createSplatField#getWorldBounds](./createsplatfield-getworldbounds.md)
- [createScene#getBounds](../world/createscene-getbounds.md)
