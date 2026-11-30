# createSplatField#getUniformBufferSize

## Summary

createSplatField#getUniformBufferSize gives the allocation size of the field's packed uniform data. Use it when provisioning storage for a custom render pass.

## Syntax

```ts
SplatField.getUniformBufferSize(): number
```

## Returns

`number` - `16` bytes, matching the byte length of [getUniformData](./createsplatfield-getuniformdata.md). The four `f32` fields cover opacity and color-source interpretation.

## See Also

- [createSplatField#getUniformData](./createsplatfield-getuniformdata.md)
- [createSplatField#uniformBuffer](./createsplatfield-uniformbuffer.md)
