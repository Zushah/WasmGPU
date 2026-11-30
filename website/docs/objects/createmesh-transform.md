# createMesh#transform

## Summary
createMesh#transform is the placement of one mesh. Use it to position, rotate, or scale the mesh while reusing the same [geometry](./wasmgpu-geometry.md) across meshes.

## Syntax
```ts
readonly Mesh.transform: Transform
readonly Mesh.geometry: Geometry
mesh.transform.setPosition(2, 0, 0);
```

## Returns
`Transform` - The live transform owned by the mesh. Rendering and world bounds use its world matrix. Destroying the mesh disposes the transform and releases one reference to its geometry.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const mesh = wgpu.createMesh(wgpu.geometry.box(1), wgpu.material.unlit());
mesh.transform.setPosition(2, 0, 0);
console.log(mesh.transform.worldPosition); // [2, 0, 0]
mesh.destroy();
wgpu.destroy();
```

## Notes
Use [setParent](./createmesh-setparent.md) to parent to another mesh. The `geometry` property exposes the shared object. Acquire a geometry reference with [retain](./geometry-retain.md) before giving it to another mesh.

## See Also
- [WasmGPU.createMesh](./wasmgpu-createmesh.md)
- [createMesh#setParent](./createmesh-setparent.md)
- [createMesh#getWorldBounds](./createmesh-getworldbounds.md)
- [WasmGPU.createTransform](../render/wasmgpu-createtransform.md)
