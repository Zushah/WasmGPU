# createNodeLink#getUniformData

## Summary
createNodeLink#getUniformData returns 64 floats for independent node and edge scale transforms, geometry and color modes, solid colors, size controls, opacity, lighting and whether a node radii buffer is present. This is a fresh snapshot. The renderer binds the colormap texture separately.

## Syntax
```ts
NodeLink.getUniformData(): Float32Array

const uniformData = nodeLink.getUniformData();
```

## Returns
`Float32Array` - A fresh snapshot of 64 floats (256 bytes).

| Float index | Contents |
| --- | --- |
| 0–3 | Nonnegative node and edge sizes, opacity clamped to `[0, 1]`, lighting flag |
| 4–23 | Packed node scale transform |
| 24–27 | Node color mode, reserved zero, node geometry mode, node radii buffer flag |
| 28–47 | Packed edge scale transform |
| 48–51 | Edge color mode, reserved zero, edge geometry mode, reserved zero |
| 52–59 | Node solid RGBA followed by edge solid RGBA |
| 60–63 | Minimum and maximum point size, point size attenuation, reserved zero |

Flags use `0` or `1`. Color modes encode RGBA, scalar, and solid as `0`, `1`, and `2`. Node geometry encodes points, spheres, ellipsoids, and cubes as `0` through `3`. Edge geometry encodes lines and cylinders as `0` and `1`.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#getUniformBufferSize](./createnodelink-getuniformbuffersize.md)
- [createNodeLink#dirtyUniforms](./createnodelink-dirtyuniforms.md)
- [createNodeLink#markUniformsClean](./createnodelink-markuniformsclean.md)
