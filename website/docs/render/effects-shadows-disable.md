# effects.shadows.disable

## Summary

effects.shadows.disable removes a directional light's shadow configuration. Use it to stop that light from casting shadows while preserving its direct lighting. Re-enable the same light with the desired settings when shadows are needed again.

## Syntax
```ts
ShadowSystem.disable(light: DirectionalLight): boolean
const removed = wgpu.effects.shadows.disable(sun);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `light` | `DirectionalLight` | Yes | Directional light to remove from shadow rendering. |

## Returns
`boolean` - `true` when the light was enabled and removed, otherwise `false`.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const sun = wgpu.createLight.directional();
const shadows = wgpu.effects.shadows;
shadows.enable(sun);

console.log(shadows.disable(sun)); // true
console.log(shadows.disable(sun)); // false
```

## Notes

Disabling an active light advances the shadow system's configuration revision.

## See Also
- [effects.shadows.enable](./effects-shadows-enable.md)
- [effects.shadows.isEnabled](./effects-shadows-isenabled.md)
