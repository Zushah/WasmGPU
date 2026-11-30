# createOverlay.system#autoUpdate

## Summary
createOverlay.system#autoUpdate indicates whether the system schedules updates automatically using requestAnimationFrame after invalidation. When false, call `overlay.update(...)` manually.

## Syntax
```ts
OverlaySystem.autoUpdate: boolean
const enabled = overlay.autoUpdate;
```

## Parameters
This property does not take parameters.

## Returns
`boolean` - Whether automatic RAF-driven updates are enabled.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const camera = wgpu.createCamera.perspective();
const overlay = wgpu.createOverlay.system({ camera, autoUpdate: false });
overlay.addLayer(wgpu.createOverlay.axisTriad());
console.log(overlay.update({ force: true })); // true
```

## See Also
- [createOverlay.system#invalidate](./createoverlay-system-invalidate.md)
- [createOverlay.system#update](./createoverlay-system-update.md)
- [createOverlay.system](./createoverlay-system.md)
