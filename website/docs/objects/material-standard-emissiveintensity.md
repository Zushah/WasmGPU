# material.standard#emissiveIntensity

## Summary

material.standard#emissiveIntensity multiplies the material's emissive contribution. It defaults to `0`. Set a positive value and a nonzero emissive factor to show emission independently of scene lighting. An emissive texture can modulate that contribution across the surface.

## Syntax
```ts
StandardMaterial.emissiveIntensity: number
material.emissiveIntensity = value;
const value = material.emissiveIntensity;
```

## Returns
`number` - The stored emissive multiplier. Assigning it marks uniforms dirty.

## See Also
- [material.standard#emissive](./material-standard-emissive.md)
- [material.standard#emissiveTexture](./material-standard-emissivetexture.md)
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
