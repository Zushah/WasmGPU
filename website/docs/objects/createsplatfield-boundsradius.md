# createSplatField#boundsRadius

## Summary

createSplatField#boundsRadius is the stored local-space sphere radius. Supply a nonnegative radius with an explicit center in the descriptor when a GPU-only field should contribute a sphere to scene bounds.

## Syntax

```ts
SplatField.boundsRadius: number
```

## Notes

The field starts with a radius of zero. The complete result from [getWorldBounds](./createsplatfield-getworldbounds.md) accounts for the field's transform.

## See Also

- [createSplatField#boundsCenter](./createsplatfield-boundscenter.md)
- [createSplatField#getLocalBounds](./createsplatfield-getlocalbounds.md)
