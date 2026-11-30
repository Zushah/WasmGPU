# createSplatField#markUniformsClean

## Summary

createSplatField#markUniformsClean clears the pending uniform write. The standard renderer calls it after writing the current [getUniformData](./createsplatfield-getuniformdata.md) snapshot.

## Syntax

```ts
SplatField.markUniformsClean(): void
```

## Notes

Custom upload paths should clear the flag only after writing the snapshot. Otherwise the renderer can skip a pending opacity or color-mode update.

## See Also

- [createSplatField#dirtyUniforms](./createsplatfield-dirtyuniforms.md)
- [createSplatField#getUniformData](./createsplatfield-getuniformdata.md)
