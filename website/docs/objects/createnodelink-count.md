# createNodeLink#count

## Summary
`nodeCount` and `edgeCount` are read-only counts for the active node records and edge pairs. CPU array setters derive counts from their input. With borrowed WebAssembly views, [refreshFromWasm](./createnodelink-refreshfromwasm.md) can infer each count or take an explicit override. Supply the corresponding count when attaching a GPU positions or endpoints buffer.

## Syntax
```ts
NodeLink.nodeCount: number
NodeLink.edgeCount: number

const nodes = nodeLink.nodeCount;
const edges = nodeLink.edgeCount;
```

## Returns
`number` - Current node count or edge count for this nodelink.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#ndShape](./createnodelink-ndshape.md)
- [createNodeLink#setNodePositions](./createnodelink-setnodepositions.md)
- [createNodeLink#setEdges](./createnodelink-setedges.md)
- [createNodeLink#decodePickElement](./createnodelink-decodepickelement.md)
