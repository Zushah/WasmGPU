# createSplatField#dropCPUData

## Summary

`createSplatField#dropCPUData()` releases retained center, rotation, scale, color, and spherical-harmonic arrays without destroying GPU resources.

## Syntax

```ts
SplatField.dropCPUData(): void
```

## Notes

Upload pending CPU data first if rendering still needs it. After dropping the arrays, the CPU record getters return `null`. Previously computed bounds remain available.

## See Also

- [createSplatField#getSplatRecord](./createsplatfield-getsplatrecord.md)
- [createSplatField#computeBoundsFromCPUData](./createsplatfield-computeboundsfromcpudata.md)
