# material.unlit#alphaCutoff

## Summary

material.unlit#alphaCutoff discards fragments whose combined material, texture and vertex alpha is below a positive threshold. Use it for cutouts on an unlit textured surface. The default `0` disables the test.

## Syntax
```ts
UnlitMaterial.alphaCutoff: number
material.alphaCutoff = value;
const value = material.alphaCutoff;
```

## Returns
`number` - The stored alpha-discard threshold. Assigning it marks uniforms dirty.

## See Also
- [material.unlit#baseColorTexture](./material-unlit-basecolortexture.md)
- [material.unlit#getUniformData](./material-unlit-getuniformdata.md)
- [material.unlit#opacity](./material-unlit-opacity.md)
