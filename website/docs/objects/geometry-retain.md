# geometry#retain

## Summary
geometry#retain adds an ownership reference to a geometry. Use it when multiple independently owned meshes share one set of vertex and index data.

## Syntax
```ts
Geometry.retain(): this
Geometry.release(): void
const shared = geometry.retain();
```

## Returns
`this` - The same geometry from `retain()`. New geometry starts with one reference, and `release()` frees its resources when the last reference is relinquished. A mesh consumes one reference and releases it on destruction. Calling either method after final release throws.

## Example
```js
const geometry = wgpu.geometry.box();
const first = wgpu.createMesh(geometry, wgpu.material.unlit());
const second = wgpu.createMesh(geometry.retain(), wgpu.material.unlit());
first.destroy();
second.destroy();
```

## See Also
- [geometry#destroy](./geometry-destroy.md)
- [WasmGPU.createMesh](./wasmgpu-createmesh.md)
- [material#retain](./material-retain.md)
