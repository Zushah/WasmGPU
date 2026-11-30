# material.data#getUniformBufferSize

## Summary

material.data#getUniformBufferSize gives the byte count for uploading packed data-material uniforms. The 96-byte block contains the scale transform, opacity and shading settings. The source data and colormap have separate bindings.

## Syntax
```ts
DataMaterial.getUniformBufferSize(): number
const result = material.getUniformBufferSize();
```

## Returns
`96`

## See Also
- [material.data#createBindGroupLayout](./material-data-createbindgrouplayout.md)
- [material.data#getUniformData](./material-data-getuniformdata.md)
