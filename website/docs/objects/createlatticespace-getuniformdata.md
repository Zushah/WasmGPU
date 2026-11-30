# createLatticeSpace#getUniformData

## Summary
createLatticeSpace#getUniformData returns 60 floats for grid placement and dimensions, the draw range, mask and value-range settings, color mode and space, opacity, lighting, solid color and the scale transform. This is a fresh snapshot. The renderer binds the colormap texture separately.

## Syntax

```ts
LatticeSpace.getUniformData(): Float32Array
```

## Returns

`Float32Array` - A fresh snapshot of 60 floats (240 bytes).

| Float index | Contents |
| --- | --- |
| 0–3 | Grid dimensions and rank |
| 4–15 | Origin, spacing, and cell scale, each as XYZ followed by zero |
| 16–23 | Inclusive minimum and exclusive maximum draw indices, each as XYZ followed by zero |
| 24–27 | Component count, color mode, color space, and mask presence |
| 28–31 | Clamped opacity, lighting flag, and value-range endpoints |
| 32–35 | Value-range presence, reserved zero, 3D flag, reserved zero |
| 36–39 | Solid RGBA |
| 40–59 | Packed scale transform |

Color mode encodes scalar, RGBA, and solid as `0`, `1`, and `2`. Color space encodes linear and sRGB as `0` and `1`. Flags use `0` or `1`. For a 2D grid, the packed Z dimension is `1` and the Z draw range is `[0, 1)`.

## See Also

- [createLatticeSpace#getUniformBufferSize](./createlatticespace-getuniformbuffersize.md)
- [createLatticeSpace#dirtyUniforms](./createlatticespace-dirtyuniforms.md)
