# createSplatField#boundsCenter

## Summary

createSplatField#boundsCenter is the local-space center of the bounding sphere. Use [getWorldBounds](./createsplatfield-getworldbounds.md) when framing against a camera in world space.

## Syntax

```ts
SplatField.boundsCenter: [number, number, number]
```

## Notes

Set explicit sphere bounds in the factory descriptor when creating a GPU-only field. This tuple starts at `[0, 0, 0]`. When the field computes bounds from a CPU source, the value comes from the resulting box.

## See Also

- [createSplatField#boundsRadius](./createsplatfield-boundsradius.md)
- [createSplatField#getLocalBounds](./createsplatfield-getlocalbounds.md)
