# createSplatField#boundsMin

## Summary

createSplatField#boundsMin is the lower corner of the local axis-aligned bounding box. With CPU-computed bounds, each splat contributes its center minus three times its largest absolute scale on every axis.

## Syntax

```ts
SplatField.boundsMin: [number, number, number]
```

## Notes

The stored corner starts at `[0, 0, 0]`. Use [getLocalBounds](./createsplatfield-getlocalbounds.md) to distinguish known bounds from an unbounded field.

## See Also

- [createSplatField#boundsMax](./createsplatfield-boundsmax.md)
- [createSplatField#getLocalBounds](./createsplatfield-getlocalbounds.md)
