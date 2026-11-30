# effects.shadows.get

## Summary

effects.shadows.get returns the configured shadow settings for a directional light. Read the snapshot to initialize a settings panel or inspect the resolved manual shadow volume. Reconfigure the light through [enable](./effects-shadows-enable.md).

## Syntax

```ts
ShadowSystem.get(light: DirectionalLight): DirectionalShadowConfiguration | null
const configuration = shadows.get(sun);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `light` | `DirectionalLight` | Yes | Directional light whose shadow configuration should be read. |

## Returns
The configured `bias`, `normalBias`, `distance`, `updateMode`, and optional fixed `volume`, or `null` when the light is not enabled. Mutating the returned object does not change runtime state.

## Type Details
```ts
type DirectionalShadowConfiguration = {
    readonly bias: number;
    readonly normalBias: number;
    readonly distance: number;
    readonly updateMode: "always" | "manual";
    readonly volume: Readonly<{
        center: [number, number, number];
        width: number;
        height?: number;
        depth?: number;
    }> | null;
};
```

The returned object is a detached public snapshot, including a copied volume center tuple. Read it again after reconfiguring the light.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const sun = wgpu.createLight.directional();
const shadows = wgpu.effects.shadows;
shadows.enable(sun, { distance: 40, updateMode: "manual" });

const configuration = shadows.get(sun);
console.log(configuration?.distance); // 40
```

## See Also
- [effects.shadows.enable](./effects-shadows-enable.md)
- [effects.shadows.isEnabled](./effects-shadows-isenabled.md)
- [effects.shadows.needsUpdate](./effects-shadows-needsupdate.md)
