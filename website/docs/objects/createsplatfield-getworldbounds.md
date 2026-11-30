# createSplatField#getWorldBounds

## Summary

createSplatField#getWorldBounds transforms the field's current local box and sphere by its world matrix. Use it to frame a field whose transform is parented or whose local coordinates differ from the scene's.

## Syntax

```ts
SplatField.getWorldBounds(): Bounds3
```

## Returns

`Bounds3` - World-space bounds, with the transformed box expressed as an axis-aligned box. When local bounds are unavailable, the result preserves that state. Supply explicit bounds for external GPU data when framing requires them.

## See Also

- [createSplatField#getLocalBounds](./createsplatfield-getlocalbounds.md)
- [createSplatField#transform](./createsplatfield-transform.md)
