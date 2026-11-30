# createLatticeSpace#markUniformsClean

## Summary

createLatticeSpace#markUniformsClean clears the pending uniform-upload flag. The renderer calls it after writing [getUniformData](./createlatticespace-getuniformdata.md) to the uniform buffer.

## Syntax

```ts
LatticeSpace.markUniformsClean(): void
```

## Notes

For a custom upload path, call it only after writing the current snapshot. Clearing the flag early can leave the renderer reading stale uniforms.

## See Also

- [createLatticeSpace#dirtyUniforms](./createlatticespace-dirtyuniforms.md)
- [createLatticeSpace#getUniformData](./createlatticespace-getuniformdata.md)
