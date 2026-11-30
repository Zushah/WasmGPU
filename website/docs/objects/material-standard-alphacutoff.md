# material.standard#alphaCutoff

## Summary

material.standard#alphaCutoff discards fragments whose combined material, texture and vertex alpha is below a positive threshold. Use it for cutout textures such as foliage masks. The default `0` disables the test.

## Syntax
```ts
StandardMaterial.alphaCutoff: number
material.alphaCutoff = value;
const value = material.alphaCutoff;
```

## Returns
`number` - The stored alpha-discard threshold. Assigning it marks uniforms dirty.

## See Also
- [material.standard#baseColorTexture](./material-standard-basecolortexture.md)
- [material.standard#opacity](./material-standard-opacity.md)
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
