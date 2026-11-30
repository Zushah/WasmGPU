# createLatticeSpace#getUniformBufferSize

## Summary

createLatticeSpace#getUniformBufferSize returns the allocation size for the lattice's packed uniform data. Use it when creating a compatible uniform buffer for a custom pass.

## Syntax

```ts
LatticeSpace.getUniformBufferSize(): number
```

## Returns

`number` - `240` bytes for 60 `f32` values. The size is the same for 2D and 3D lattices and matches the byte length of [getUniformData](./createlatticespace-getuniformdata.md).

## See Also

- [createLatticeSpace#getUniformData](./createlatticespace-getuniformdata.md)
- [createLatticeSpace#uniformBuffer](./createlatticespace-uniformbuffer.md)
