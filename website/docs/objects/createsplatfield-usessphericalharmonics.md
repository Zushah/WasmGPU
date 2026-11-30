# createSplatField#usesSphericalHarmonics

## Summary

createSplatField#usesSphericalHarmonics distinguishes view-dependent coefficient data from direct RGBA. Check it immediately after configuring a source, including before its coefficient buffer has been uploaded.

## Syntax

```ts
readonly SplatField.usesSphericalHarmonics: boolean
```

## Notes

When true, the renderer evaluates the coefficients for the current view direction. The degree determines how many RGB coefficient triples to supply per splat.

## See Also

- [createSplatField#shDegree](./createsplatfield-shdegree.md)
- [createSplatField#getSphericalHarmonicsRecord](./createsplatfield-getsphericalharmonicsrecord.md)
