# createSplatField#bindGroup

## Summary

createSplatField#bindGroup exposes the render bind group for the current splat buffers, sorted indices and uniforms. Read it for renderer diagnostics.

## Syntax

```ts
SplatField.bindGroup: GPUBindGroup | null
```

## Returns

`GPUBindGroup | null` - A borrowed group. It starts at `null`, and a non-empty field needs its core buffers before the renderer can build it. Re-read it after a resource change because a later render can replace the group.

## See Also

- [createSplatField#bindGroupKey](./createsplatfield-bindgroupkey.md)
- [createSplatField#upload](./createsplatfield-upload.md)
