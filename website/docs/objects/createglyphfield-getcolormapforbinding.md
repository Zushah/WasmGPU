# createGlyphField#getColormapForBinding

## Summary
createGlyphField#getColormapForBinding returns the colormap used for GPU binding. It returns an assigned map as-is or resolves a built-in name to its shared map.

## Syntax
```ts
GlyphField.getColormapForBinding(): Colormap
const result = glyphField.getColormapForBinding();
```

## Returns
`Colormap` - The borrowed map for this binding. An external texture view can be bound only on its original device. Check [canSampleCPU](./colormap-cansamplecpu.md) before reading colors on the CPU.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const glyphField = wgpu.createGlyphField({ instanceCount: 1, positions: new Float32Array([0, 0, 0, 0]), rotations: new Float32Array([0, 0, 0, 1]), scales: new Float32Array([1, 1, 1, 0]), attributes: new Float32Array([0.5, 0, 0, 0]), scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 } });
const colormap = glyphField.getColormapForBinding();
console.log(colormap === wgpu.color.map.viridis()); // true
glyphField.destroy();
wgpu.destroy();
```

## See Also
- [color.map.fromStops](./color-map-fromstops.md)
- [createGlyphField#colormap](./createglyphfield-colormap.md)
- [createGlyphField#getColormapKey](./createglyphfield-getcolormapkey.md)
