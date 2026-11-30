# createSplatField#getSphericalHarmonicsRecord

## Summary

createSplatField#getSphericalHarmonicsRecord copies one splat's retained CPU coefficients in basis order. Each record contains `(shDegree + 1) ** 2` consecutive RGB triples.

## Syntax

```ts
SplatField.getSphericalHarmonicsRecord(index: number): number[] | null
const coefficients = splatField.getSphericalHarmonicsRecord(index);
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `number` | Yes | Integer splat index from zero through `splatCount - 1`. |

## Returns

`number[] | null` - A copy of the coefficients, or `null` when SH colors are inactive, CPU data is unavailable, or the index is invalid.

## See Also

- [createSplatField#shDegree](./createsplatfield-shdegree.md)
- [createSplatField#getSplatRecord](./createsplatfield-getsplatrecord.md)
