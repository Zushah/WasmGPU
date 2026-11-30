# createPointCloud#getUniformData

## Summary
createPointCloud#getUniformData packs point sizing, opacity, softness, scale transform and color mode for a uniform upload. The renderer binds the colormap separately.

## Syntax
```ts
PointCloud.getUniformData(): Float32Array
const result = pointCloud.getUniformData();
```

## Returns
`Float32Array` - A fresh snapshot of 28 floats (`112` bytes). Packing clamps base size, minimum size and attenuation to zero or greater, keeps the maximum size at or above the minimum, and clamps opacity and softness to `[0, 1]`.

| Float index | Contents |
| --- | --- |
| 0–3 | Base size, minimum size, maximum size, distance attenuation |
| 4–23 | Packed scale transform |
| 24–27 | Opacity, softness, reserved zero, color mode (`0` for RGBA and `1` for scalar) |

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const pointCloud = wgpu.createPointCloud({ data: new Float32Array([0, 0, 0, 0.1, 1, 0, 0, 0.8]), scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 } });
const uniforms = pointCloud.getUniformData();
console.log(uniforms.length, uniforms.byteLength); // 28, 112
pointCloud.destroy();
wgpu.destroy();
```

## See Also
- [createPointCloud#basePointSize](./createpointcloud-basepointsize.md)
- [createPointCloud#dirtyUniforms](./createpointcloud-dirtyuniforms.md)
- [createPointCloud#getUniformBufferSize](./createpointcloud-getuniformbuffersize.md)
- [createPointCloud#opacity](./createpointcloud-opacity.md)
