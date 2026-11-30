# createNodeLink#getNodeRecord

## Summary
These methods return the retained CPU-side records for a node or an edge.

- `NodeLink.getNodeRecord` requires retained CPU node positions.
- `NodeLink.getEdgeRecord` requires retained CPU edge pairs.
- Edge endpoint positions are in local coordinates and require retained CPU node positions for both endpoints.
- Scalar and color fields can be `null` when those optional CPU-side arrays are unavailable.
- `index` must be an in-range integer. Other numeric values are unsupported.

## Syntax
```ts
NodeLink.getNodeRecord(index: number): {
    position: [number, number, number];
    scalar: number | null;
    color: [number, number, number, number] | null;
} | null

NodeLink.getEdgeRecord(index: number): {
    src: number;
    dst: number;
    scalar: number | null;
    color: [number, number, number, number] | null;
    srcPosition: [number, number, number] | null;
    dstPosition: [number, number, number] | null;
} | null
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `number` | Yes | Node index for `NodeLink.getNodeRecord` or edge index for `NodeLink.getEdgeRecord`. |

## Returns
Node or edge record data when the required retained CPU data exists; otherwise `null`.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const graph = wgpu.createNodeLink({
    nodePositions: new Float32Array([0, 0, 0, 1, 0, 0]),
    edges: new Uint32Array([0, 1]),
    keepCPUData: true
});
const node = graph.getNodeRecord(1);
const edge = graph.getEdgeRecord(0);
console.log(node.position, edge.src, edge.dst); // [1, 0, 0], 0, 1
graph.destroy();
```

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#setNodePositions](./createnodelink-setnodepositions.md)
- [createNodeLink#setEdges](./createnodelink-setedges.md)
- [createNodeLink#dropCPUData](./createnodelink-dropcpudata.md)
- [WasmGPU.pick](../interact/wasmgpu-pick.md)
