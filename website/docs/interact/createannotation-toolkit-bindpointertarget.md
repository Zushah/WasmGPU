# createAnnotation.toolkit#bindPointerTarget

## Summary
createAnnotation.toolkit#bindPointerTarget changes the DOM element that receives annotation pointer events.
Existing bindings are removed before the new target is applied.

## Syntax
```ts
WasmGPU.createAnnotation.toolkit().bindPointerTarget(target: HTMLElement | null): this
toolkit.bindPointerTarget(target);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `target` | <code>HTMLElement &#124; null</code> | Yes | New pointer event source, or `null` to disable target binding. |

## Returns
`this` - Returns the same toolkit.

## Example
```js
const canvas = document.querySelector("canvas");
const hud = document.getElementById("interaction-layer");
const wgpu = await WasmGPU.create(canvas);
const toolkit = wgpu.createAnnotation.toolkit({ canvas, autoBindPointerEvents: true });

toolkit.bindPointerTarget(hud);
```

## See Also
- [createAnnotation.toolkit#setAutoBindPointerEvents](./createannotation-toolkit-setautobindpointerevents.md)
- [createAnnotation.toolkit#attach](./createannotation-toolkit-attach.md)
