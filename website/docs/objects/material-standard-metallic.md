# material.standard#metallic

## Summary

material.standard#metallic controls how strongly the standard material responds as a metal. The default is `0` for a dielectric surface. Assign `1` for a fully metallic surface or use intermediate values with a metallic–roughness texture.

## Syntax
```ts
StandardMaterial.metallic: number
material.metallic = value;
const value = material.metallic;
```

## Returns
`number` - The stored metallic factor. The constructor stores its descriptor value directly. Assigning the property clamps it to `[0, 1]` and marks uniforms dirty.

## See Also
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
- [material.standard#metallicRoughnessTexture](./material-standard-metallicroughnesstexture.md)
- [material.standard#roughness](./material-standard-roughness.md)
