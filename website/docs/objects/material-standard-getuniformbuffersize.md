# material.standard#getUniformBufferSize

## Summary

material.standard#getUniformBufferSize gives the allocation size for the material's packed parameters in a custom pass. The 816-byte result matches the 204 floats returned by [getUniformData](./material-standard-getuniformdata.md), including space for texture transforms and extension settings.

## Syntax
```ts
StandardMaterial.getUniformBufferSize(): number
const result = material.getUniformBufferSize();
```

## Returns
`number` - Always `816`.

## See Also
- [material.standard#createBindGroupLayout](./material-standard-createbindgrouplayout.md)
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
