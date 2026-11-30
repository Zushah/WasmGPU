# createControls.navigation#setMode

## Summary
createControls.navigation#setMode switches interaction behavior among `orbit`, `trackball`, and `fly`.
The current camera pose is preserved across the mode change.
Use it to expose runtime mode toggles in UI controls.

## Syntax
```ts
WasmGPU.createControls.navigation().setMode(mode: NavigationMode): this
controls.setMode(mode);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | `NavigationMode` | Yes | Requested controls mode: `"orbit"`, `"trackball"`, or `"fly"`. |

## Returns
`this` - Returns the same controls instance.

## Type Details
```ts
type NavigationMode = "orbit" | "trackball" | "fly";
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const camera = wgpu.createCamera.perspective({ fov: 50, aspect: canvas.clientWidth / canvas.clientHeight, near: 0.1, far: 1000 });
const controls = wgpu.createControls.navigation(camera, canvas, { mode: "orbit" });

const button = document.createElement("button");
button.textContent = "Switch controls";
canvas.after(button);
button.addEventListener("click", () => {
    controls.setMode(controls.mode === "orbit" ? "trackball" : "orbit");
});
```

## See Also
- [createControls.navigation#mode](./createcontrols-navigation-mode.md)
- [createControls.navigation#setView](./createcontrols-navigation-setview.md)
- [createControls.orbit](./createcontrols-orbit.md)
- [createControls.trackball](./createcontrols-trackball.md)
- [createControls.fly](./createcontrols-fly.md)
