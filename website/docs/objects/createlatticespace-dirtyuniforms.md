# createLatticeSpace#dirtyUniforms

## Summary

createLatticeSpace#dirtyUniforms reports whether the packed uniform data needs uploading. It starts at `true`. Changes to settings such as origin, spacing or opacity mark it dirty again.

## Syntax

```ts
readonly LatticeSpace.dirtyUniforms: boolean
```

## Notes

Use it when maintaining a custom uniform upload. The standard renderer checks the flag and clears it after writing [getUniformData](./createlatticespace-getuniformdata.md) into the buffer.

## See Also

- [createLatticeSpace#markUniformsClean](./createlatticespace-markuniformsclean.md)
- [createLatticeSpace#getUniformData](./createlatticespace-getuniformdata.md)
