# createSplatField#dirtyUniforms

## Summary

createSplatField#dirtyUniforms reports whether the packed render parameters need uploading. It starts dirty, and changing opacity scale marks it dirty again.

## Syntax

```ts
readonly SplatField.dirtyUniforms: boolean
```

## Notes

The standard renderer clears it after writing [getUniformData](./createsplatfield-getuniformdata.md). A custom pass can use the same flag to avoid uploading the uniform block on every draw.

## See Also

- [createSplatField#markUniformsClean](./createsplatfield-markuniformsclean.md)
- [createSplatField#getUniformData](./createsplatfield-getuniformdata.md)
