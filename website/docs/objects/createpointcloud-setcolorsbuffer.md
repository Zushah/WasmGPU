# createPointCloud#setColorsBuffer

## Summary
createPointCloud#setColorsBuffer replaces the optional packed RGBA color buffer. The buffer is borrowed by default; pass `{ ownBuffer: true }` to transfer destruction responsibility. Passing `null` removes the external color buffer.

The point count must already be greater than zero when a non-null buffer is supplied. The buffer must be live, belong to the same GPU device, have at least `pointCount * 16` bytes of record capacity, and include `GPUBufferUsage.STORAGE`. The call clears retained CPU colors, detaches any Wasm color source, and destroys the previous buffer when replacing a different handle that the cloud owned. This method does not change `colorMode`.

## Syntax
```ts
PointCloud.setColorsBuffer(
    buffer: GPUBuffer | null,
    opts?: { ownBuffer?: boolean }
): void
pointCloud.setColorsBuffer(buffer, opts);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `buffer` | <code>GPUBuffer &#124; null</code> | Yes | Compatible packed `vec4<f32>` color buffer with one record per point, or `null` to remove it. |
| `opts` | `{ ownBuffer?: boolean }` | No | Set `ownBuffer: true` to transfer destruction responsibility for a non-null buffer. |

## Returns
`void`

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const pointCloud = wgpu.createPointCloud({
    data: new Float32Array([0, 0, 0, 1]),
    colorMode: "rgba",
    scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 }
});
const { device, queue } = wgpu.gpu;
const colorBuffer = device.createBuffer({
    size: 16,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
});
queue.writeBuffer(colorBuffer, 0, new Float32Array([1, 0, 0, 1]));
pointCloud.setColorsBuffer(colorBuffer);

// When finished with the cloud and its borrowed buffer:
pointCloud.destroy();
colorBuffer.destroy();
wgpu.destroy();
```

## See Also
- [createPointCloud#colorMode](./createpointcloud-colormode.md)
- [createPointCloud#setPointsBuffer](./createpointcloud-setpointsbuffer.md)
- [createPointCloud#destroy](./createpointcloud-destroy.md)
- [createPointCloud#setColors](./createpointcloud-setcolors.md)
