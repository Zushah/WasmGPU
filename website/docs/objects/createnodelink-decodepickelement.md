# createNodeLink#decodePickElement

## Summary
createNodeLink#decodePickElement converts a flat pick index into a node or edge index. Nodes occupy the first `nodeCount` entries. Edges follow in edge order, so the first edge has flat index `nodeCount` and returns `componentIndex: 0`.

## Syntax
```ts
NodeLink.decodePickElement(elementIndex: number): { component: "node" | "edge"; componentIndex: number } | null

const decoded = nodeLink.decodePickElement(elementIndex);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `elementIndex` | `number` | Yes | Zero-based pick index in the nonnegative signed 32-bit range. |

## Returns
`{ component: "node" | "edge"; componentIndex: number } | null` - Decoded component kind and component index, or `null` when the element index is out of range.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#count](./createnodelink-count.md)
- [createNodeLink#ndShape](./createnodelink-ndshape.md)
- [createNodeLink#getNodeRecord](./createnodelink-getnoderecord.md)
- [WasmGPU.pick](../interact/wasmgpu-pick.md)
