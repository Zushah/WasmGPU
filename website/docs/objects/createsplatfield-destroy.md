# createSplatField#destroy

## Summary

`createSplatField#destroy()` disposes the transform, retained CPU/WebAssembly references, uniforms, and GPU buffers owned by the field. Borrowed GPU buffers and producer-owned WebAssembly allocations survive.

To destroy an attached object individually, call [scene.remove(object)](../world/createscene-remove.md) first. [Destroying the scene](../world/createscene-destroy.md) destroys the objects it still contains.

## Syntax

```ts
SplatField.destroy(): void
```

## Notes

Borrowed buffers and WebAssembly allocations are not destroyed. Buffers passed with `ownBuffers: true` are destroyed. The method does not detach the field from a scene; remove it first or let `Scene.destroy()` handle attached fields.

## See Also

- [createScene#remove](../world/createscene-remove.md)
- [createScene#destroy](../world/createscene-destroy.md)
