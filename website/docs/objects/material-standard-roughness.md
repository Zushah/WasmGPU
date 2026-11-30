# material.standard#roughness

## Summary

material.standard#roughness controls the spread of specular reflections. Lower values give sharper highlights. The default is `1`. Use a metallic–roughness texture when the roughness should vary across the surface.

## Syntax
```ts
StandardMaterial.roughness: number
material.roughness = value;
const value = material.roughness;
```

## Returns
`number` - The stored roughness factor. The constructor stores its descriptor value directly. Assigning the property clamps it to `[0, 1]` and marks uniforms dirty.

## See Also
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
- [material.standard#metallic](./material-standard-metallic.md)
- [material.standard#metallicRoughnessTexture](./material-standard-metallicroughnesstexture.md)
