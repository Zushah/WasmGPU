# createSplatField#ndShape

## Summary

`createSplatField#ndShape` is an optional shape of positive signed 32-bit integers used to decode linear splat indices.

## Syntax

```ts
SplatField.ndShape: number[] | null
splatField.ndShape = [depth, height, width];
```

## Notes

The getter and setter copy the shape. Assign `null` or `[]` to clear it. The shape can describe the source grid independently of the active `splatCount`. Pick indices decode in row-major order, with the last dimension changing fastest.

## See Also

- [createSplatField#mapLinearIndexToNd](./createsplatfield-maplinearindextond.md)
- [createSplatField#splatCount](./createsplatfield-splatcount.md)
