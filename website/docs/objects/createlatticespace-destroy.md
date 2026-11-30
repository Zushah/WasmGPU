# createLatticeSpace#destroy

## Summary

`createLatticeSpace#destroy()` disposes the transform, listeners, retained data, WebAssembly references, uniforms, and GPU buffers owned by the space. Borrowed GPU buffers and producer-owned WebAssembly allocations survive.

To destroy an attached object individually, call [scene.remove(object)](../world/createscene-remove.md) first. [Destroying the scene](../world/createscene-destroy.md) destroys the objects it still contains.

## Syntax

```ts
LatticeSpace.destroy(): void
```

## Notes

Borrowed buffers and WebAssembly allocations are not destroyed. The method does not detach the object from a scene; remove it first or let `Scene.destroy()` handle attached spaces.

## See Also

- [createScene#remove](../world/createscene-remove.md)
- [createScene#destroy](../world/createscene-destroy.md)
