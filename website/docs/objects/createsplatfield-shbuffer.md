# createSplatField#shBuffer

## Summary

createSplatField#shBuffer exposes GPU storage for view-dependent color. It contains RGB coefficient triples in basis order for each splat. For degree `d`, each splat occupies `3 * (d + 1) ** 2` consecutive `f32` values.

## Syntax

```ts
SplatField.shBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - Current coefficient buffer, or `null` for direct colors or before coefficient upload. Check [usesSphericalHarmonics](./createsplatfield-usessphericalharmonics.md) when testing the source mode before upload.

## See Also

- [createSplatField#shDegree](./createsplatfield-shdegree.md)
- [createSplatField#usesSphericalHarmonics](./createsplatfield-usessphericalharmonics.md)
- [createSplatField#setWasmSphericalHarmonics](./createsplatfield-setwasmsphericalharmonics.md)
