# createPointCloud#getColormapForBinding

## Summary
createPointCloud#getColormapForBinding returns the texture-backed colormap used for GPU binding. It returns an assigned map as-is or resolves a built-in name to its shared map.

## Syntax
```ts
PointCloud.getColormapForBinding(): Colormap
const result = pointCloud.getColormapForBinding();
```

## Returns
`Colormap` - The borrowed map for this binding. An external texture view can be bound only on its original device. Check [canSampleCPU](./colormap-cansamplecpu.md) before reading colors on the CPU.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const pointCloud = wgpu.createPointCloud({ data: new Float32Array([0, 0, 0, 0.1, 1, 0, 0, 0.8]), scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 } });
const colormap = pointCloud.getColormapForBinding();
console.log(colormap === wgpu.color.map.viridis()); // true
pointCloud.destroy();
wgpu.destroy();
```

## See Also
- [color.map.fromStops](./color-map-fromstops.md)
- [createPointCloud#colormap](./createpointcloud-colormap.md)
- [createPointCloud#getColormapKey](./createpointcloud-getcolormapkey.md)
