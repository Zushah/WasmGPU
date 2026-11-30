# createNodeLink#scaleTransform

## Summary
`nodeScaleTransform` and `edgeScaleTransform` return independent copies of the graph's normalized scalar mappings. Use [the matching setter](./createnodelink-setscaletransform.md) to change either mapping.

Scalar rendering reads one float per node or edge and applies its mapping. Extraction settings such as stride and component index are passed to the [statistics descriptors](./createnodelink-getnodescalesourcedescriptor.md).

## Syntax
```ts
NodeLink.nodeScaleTransform: ScaleTransform
NodeLink.edgeScaleTransform: ScaleTransform

const nodeScale = nodeLink.nodeScaleTransform;
const edgeScale = nodeLink.edgeScaleTransform;
```

## Returns
`ScaleTransform` - Cloned node or edge scale-transform state currently active on this nodelink.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#setScaleTransform](./createnodelink-setscaletransform.md)
- [createNodeLink#applyScaleStats](./createnodelink-applyscalestats.md)
- [createNodeLink#getNodeScaleSourceDescriptor](./createnodelink-getnodescalesourcedescriptor.md)
- [createNodeLink#nodeColorMode](./createnodelink-nodecolormode.md)
