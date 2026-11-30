# createSplatField#uniformBuffer

## Summary

createSplatField#uniformBuffer holds the renderer's packed opacity and color-source parameters. The renderer creates it when binding a drawable field, then rewrites it when the uniform settings change.

## Syntax

```ts
SplatField.uniformBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - A borrowed GPU buffer, or `null` before allocation. The field destroys it during cleanup. For CPU-side values, call [getUniformData](./createsplatfield-getuniformdata.md).

## See Also

- [createSplatField#getUniformBufferSize](./createsplatfield-getuniformbuffersize.md)
- [createSplatField#getUniformData](./createsplatfield-getuniformdata.md)
