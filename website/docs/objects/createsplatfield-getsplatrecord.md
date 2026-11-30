# createSplatField#getSplatRecord

## Summary

createSplatField#getSplatRecord copies one retained CPU record for inspection. Position, quaternion, and scale are in the field's local space.

## Syntax

```ts
SplatField.getSplatRecord(index: number): {
    position: [number, number, number];
    rotation: [number, number, number, number];
    scale: [number, number, number];
    opacity: number;
    color: [number, number, number, number] | null;
    sphericalHarmonicsDegree: SplatFieldSHDegree | null;
    sphericalHarmonics: number[] | null;
    packed: [number, number, number, number];
} | null
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `number` | Yes | Integer splat index from zero through `splatCount - 1`. |

## Returns

`object | null` - The record, or `null` for an invalid index or when any required CPU channel is unavailable. `packed` stores `[x, y, z, opacity]`. The `color` field contains retained RGBA when present, including fallback RGBA for coefficient-colored fields. The spherical-harmonic fields are `null` when CPU coefficients are unavailable.

## Notes

Set `keepCPUData: true` when creating or refreshing the field if records are needed after upload.

## See Also

- [createSplatField#getSphericalHarmonicsRecord](./createsplatfield-getsphericalharmonicsrecord.md)
- [createSplatField#dropCPUData](./createsplatfield-dropcpudata.md)
