# createSplatField#mapLinearIndexToNd

## Summary

createSplatField#mapLinearIndexToNd locates a picked splat in the configured `ndShape`. The last dimension changes fastest.

## Syntax

```ts
SplatField.mapLinearIndexToNd(index: number): number[] | null
const coordinates = splatField.mapLinearIndexToNd(index);
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `number` | Yes | Zero-based splat index in the nonnegative signed 32-bit range. |

## Returns

`number[] | null` - The decoded index, or `null` when no shape is configured or the index is invalid.

## See Also

- [createSplatField#ndShape](./createsplatfield-ndshape.md)
- [createSplatField#getSplatRecord](./createsplatfield-getsplatrecord.md)
