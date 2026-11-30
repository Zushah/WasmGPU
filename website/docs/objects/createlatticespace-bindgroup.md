# createLatticeSpace#bindGroup

## Summary

createLatticeSpace#bindGroup exposes the group assembled by the renderer for a draw. It groups cell data, mask and uniform buffers with the colormap texture and sampler. Use it to inspect renderer state.

## Syntax

```ts
LatticeSpace.bindGroup: GPUBindGroup | null
```

## Returns

`GPUBindGroup | null` - A borrowed group, initially `null`. A draw or pick can rebuild it when the resource bindings change. Keep it read-only and read the property again after updating buffers or the colormap.

## See Also

- [createLatticeSpace#bindGroupKey](./createlatticespace-bindgroupkey.md)
- [createLatticeSpace#upload](./createlatticespace-upload.md)
