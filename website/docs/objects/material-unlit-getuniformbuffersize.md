# material.unlit#getUniformBufferSize

## Summary

material.unlit#getUniformBufferSize gives the byte count for uploading the packed unlit material parameters. The 64-byte block holds base color, opacity, alpha cutoff and the base-color UV transform.

## Syntax
```ts
UnlitMaterial.getUniformBufferSize(): number
const result = material.getUniformBufferSize();
```

## Returns
`number` - Always `64`.

## See Also
- [material.unlit#createBindGroupLayout](./material-unlit-createbindgrouplayout.md)
- [material.unlit#getUniformData](./material-unlit-getuniformdata.md)
