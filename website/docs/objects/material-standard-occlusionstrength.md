# material.standard#occlusionStrength

## Summary

material.standard#occlusionStrength controls how much the sampled occlusion texture attenuates the ambient contribution. The default `1` applies the full effect. Use `0` to suppress the effect while keeping the texture assigned.

## Syntax
```ts
StandardMaterial.occlusionStrength: number
material.occlusionStrength = value;
const value = material.occlusionStrength;
```

## Returns
`number` - The stored strength multiplier. Assigning it marks uniforms dirty.

## See Also
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
- [material.standard#occlusionTexture](./material-standard-occlusiontexture.md)
