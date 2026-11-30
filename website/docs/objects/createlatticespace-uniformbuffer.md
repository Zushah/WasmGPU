# createLatticeSpace#uniformBuffer

## Summary

createLatticeSpace#uniformBuffer holds the packed lattice settings after renderer initialization. The standard renderer creates and updates it as needed for binding.

## Syntax

```ts
LatticeSpace.uniformBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - A borrowed uniform buffer or `null` before allocation. The lattice destroys the buffer in [destroy](./createlatticespace-destroy.md).

## See Also

- [createLatticeSpace#getUniformBufferSize](./createlatticespace-getuniformbuffersize.md)
- [createLatticeSpace#getUniformData](./createlatticespace-getuniformdata.md)
