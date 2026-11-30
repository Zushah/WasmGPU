# createOverlay.legend#update

## Summary
createOverlay.legend#update repositions the legend, resolves source transform/colormap information, and redraws gradient/ticks when needed. It reacts to invalidation reasons such as scale, colormap, viewport, and layout changes. The legend samples its colormap in sRGB. It displays a message if source resolution or CPU sampling fails, including when the map is GPU-only. OverlaySystem calls this during update passes.

## Syntax
```ts
LegendLayer.update(ctx: OverlayUpdateContext): void
layer.update(ctx);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `ctx` | `OverlayUpdateContext` | Yes | Overlay frame context with camera, scene, viewport, and reason set. |

## Returns
`void` - No return value.

## Type Details
### OverlayUpdateContext

```ts
type OverlayUpdateContext = {
    camera: Camera;
    scene: Scene | null;
    width: number;
    height: number;
    dpr: number;
    nowMs: number;
    reasons: ReadonlySet<OverlayInvalidationReason>;
    root: HTMLDivElement;
};
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const camera = wgpu.createCamera.perspective();
const overlay = wgpu.createOverlay.system({ camera, autoUpdate: false });
const legend = wgpu.createOverlay.legend({
    source: { scaleTransform: { mode: "linear", domainMin: 0, domainMax: 10 }, colormap: "inferno" }
});
overlay.addLayer(legend);
console.log(overlay.update({ force: true, reasons: ["manual", "scale"] })); // true
```

## See Also
- [createOverlay.legend#setSource](./createoverlay-legend-setsource.md)
- [createOverlay.system#update](./createoverlay-system-update.md)
- [createOverlay.system#invalidate](./createoverlay-system-invalidate.md)
