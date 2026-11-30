# createGlyphField#computeBoundsFromCPUData

## Summary
createGlyphField#computeBoundsFromCPUData derives local bounds from retained positions, scales, optional rotations, and the glyph geometry's bounding sphere. The bound encloses the sphere for each glyph after applying its instance transform. Keep positions and scales on the CPU if you need to call this after upload. With no instances or missing positions or scales, it leaves the bounds as they are. A successful calculation replaces any explicit bounds.

## Syntax
```ts
GlyphField.computeBoundsFromCPUData(): void
glyphField.computeBoundsFromCPUData();
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const glyphField = wgpu.createGlyphField({ instanceCount: 1, positions: new Float32Array([0, 0, 0, 0]), rotations: new Float32Array([0, 0, 0, 1]), scales: new Float32Array([1, 1, 1, 0]), attributes: new Float32Array([0.5, 0, 0, 0]), scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 } });
glyphField.computeBoundsFromCPUData();
console.log(glyphField.getLocalBounds().empty); // false
glyphField.destroy();
wgpu.destroy();
```

## See Also
- [createGlyphField#getBounds](./createglyphfield-getbounds.md)
- [createGlyphField#getLocalBounds](./createglyphfield-getlocalbounds.md)
- [createGlyphField#getWorldBounds](./createglyphfield-getworldbounds.md)
