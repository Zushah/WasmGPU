# createGlyphField#getUniformData

## Summary
createGlyphField#getUniformData packs the scale transform, opacity, color mode, lighting flag and solid color for a uniform upload. The renderer binds the colormap separately.

## Syntax
```ts
GlyphField.getUniformData(): Float32Array
const result = glyphField.getUniformData();
```

## Returns
`Float32Array` - A fresh snapshot of 28 floats (`112` bytes). Packing clamps opacity to `[0, 1]`.

| Float index | Contents |
| --- | --- |
| 0–19 | Packed scale transform |
| 20–23 | Opacity, reserved zero, color mode (`0` RGBA, `1` scalar, `2` solid), lighting flag (`0` or `1`) |
| 24–27 | Solid RGBA |

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const glyphField = wgpu.createGlyphField({ instanceCount: 1, positions: new Float32Array([0, 0, 0, 0]), rotations: new Float32Array([0, 0, 0, 1]), scales: new Float32Array([1, 1, 1, 0]), attributes: new Float32Array([0.5, 0, 0, 0]), scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 } });
const uniforms = glyphField.getUniformData();
console.log(uniforms.length, uniforms.byteLength); // 28, 112
glyphField.destroy();
wgpu.destroy();
```

## See Also
- [createGlyphField#dirtyUniforms](./createglyphfield-dirtyuniforms.md)
- [createGlyphField#getUniformBufferSize](./createglyphfield-getuniformbuffersize.md)
- [createGlyphField#markUniformsClean](./createglyphfield-markuniformsclean.md)
