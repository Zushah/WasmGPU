# createSelectionStore#remove

## Summary
createSelectionStore#remove deletes one or more hits from the selection.
It matches entries by object ID and element index. A single `null` or `undefined` input and absent entries are ignored. Pass only actual hits inside an array.

## Syntax
```ts
WasmGPU.createSelectionStore().remove(hit: PickHit | PickHit[] | null | undefined): this
selection.remove(hit);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `hit` | <code>PickHit &#124; PickHit[] &#124; null &#124; undefined</code> | Yes | Hit or hit list to remove from selection. |

## Returns
`this` - Returns the same store for chaining.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const scene = wgpu.createScene();
const camera = wgpu.createCamera.perspective({ fov: 60, aspect: canvas.clientWidth / canvas.clientHeight, near: 0.1, far: 1000 });
camera.transform.setPosition(0, 0, 3);
camera.lookAt(0, 0, 0);
scene.add(wgpu.createPointCloud({
    data: new Float32Array([0, 0, 0, 1]),
    basePointSize: 12,
    scaleTransform: {}
}));
const selection = wgpu.createSelectionStore();

const hit = await wgpu.pick(scene, camera, canvas.clientWidth / 2, canvas.clientHeight / 2);
if (hit) {
    selection.add(hit);
    selection.remove(hit);
    console.log(selection.size); // 0
}
```

## See Also
- [createSelectionStore#add](./createselectionstore-add.md)
- [createSelectionStore#toggle](./createselectionstore-toggle.md)
- [createSelectionStore#apply](./createselectionstore-apply.md)
