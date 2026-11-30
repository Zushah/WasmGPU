# createSplatField#boundsMax

## Summary

createSplatField#boundsMax is the upper corner of the local axis-aligned bounding box. With CPU-computed bounds, each splat contributes its center plus three times its largest absolute scale on each axis. Pass explicit bounds in the descriptor for GPU-only data when scene framing needs the box.

## Syntax

```ts
SplatField.boundsMax: [number, number, number]
```

## Notes

Use [getLocalBounds](./createsplatfield-getlocalbounds.md) for the complete bounds result and its validity state. The stored corner starts at `[0, 0, 0]`.

## See Also

- [createSplatField#boundsMin](./createsplatfield-boundsmin.md)
- [createSplatField#getLocalBounds](./createsplatfield-getlocalbounds.md)
