# createNodeLink#upload

## Summary
`createNodeLink#upload` copies dirty CPU and Wasm-view channels into owned storage buffers and flushes queued subrange updates. External GPU channels are used directly. Renderer integration invokes this path as needed. If `keepCPUData` is false, retained records are dropped afterward. Pending update bytes are copied when queued, so callers may reuse patch arrays before upload.

## Syntax
```ts
NodeLink.upload(device: GPUDevice, queue: GPUQueue): void

nodeLink.upload(device, queue);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `device` | `GPUDevice` | Yes | Device used to create node and link storage buffers when needed. |
| `queue` | `GPUQueue` | Yes | Queue used for full uploads and queued subrange writes. |

## Returns
`void` - No return value. The call uploads pending nodelink data to GPU resources.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const nodeLink = wgpu.createNodeLink({
    nodePositions: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]),
    edges: new Uint32Array([0, 1, 1, 2])
});
nodeLink.setNodeScalars(new Float32Array([0.2, 0.4, 0.8]));
nodeLink.updateEdges(new Uint16Array([2, 0]), 1);
nodeLink.upload(wgpu.gpu.device, wgpu.gpu.queue);
nodeLink.destroy();
wgpu.destroy();
```

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#setNodePositions](./createnodelink-setnodepositions.md)
- [createNodeLink#setEdges](./createnodelink-setedges.md)
- [createNodeLink#dropCPUData](./createnodelink-dropcpudata.md)
- [createNodeLink#getNodeRecord](./createnodelink-getnoderecord.md)
