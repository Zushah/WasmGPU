# createLatticeSpace#bindGroupKey

## Summary

createLatticeSpace#bindGroupKey is an opaque token for the resource bindings used by the renderer. It starts at `null`. Replacing a data buffer, mask buffer or colormap clears the token until the renderer next builds the group.

## Syntax

```ts
LatticeSpace.bindGroupKey: string | null
const key = lattice.bindGroupKey;
```

## Returns

`string | null` - A renderer-local token for diagnostics. Treat any string as opaque and leave assignment to the renderer. A `null` key can occur while the previous `bindGroup` handle is still present.

## Example

```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const scene = wgpu.createScene();
const camera = wgpu.createCamera.perspective();
camera.transform.setPosition(0, 0, 5);
const lattice = wgpu.createLatticeSpace({ dimensions: [1, 1], data: new Float32Array([0.5]) });
scene.add(lattice);

wgpu.render(scene, camera);
console.log(lattice.bindGroupKey !== null); // true
lattice.colormap = "cividis";
console.log(lattice.bindGroupKey === null); // true

scene.destroy();
camera.destroy();
wgpu.destroy();
```

## Notes

An in-place GPU write changes buffer contents while preserving the binding. Call [markDataDirty](./createlatticespace-markdatadirty.md) or [markMaskDirty](./createlatticespace-markmaskdirty.md) after such writes so dependent work sees the change. The key alone cannot indicate whether the data changed.

## See Also

- [createLatticeSpace#bindGroup](./createlatticespace-bindgroup.md)
- [createLatticeSpace#upload](./createlatticespace-upload.md)
