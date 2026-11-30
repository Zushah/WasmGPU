# WasmGPU.createNodeLink

## Summary
WasmGPU.createNodeLink creates a graph-style scene object with explicit node and edge data. It supports CPU arrays, external GPU buffers, scalar-driven color mapping, direct RGBA colors, and mixed node/edge geometry modes.

## Syntax
```ts
WasmGPU.createNodeLink(descriptor: NodeLinkDescriptor): NodeLink
const result = wgpu.createNodeLink(descriptor);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `descriptor` | `NodeLinkDescriptor` | Yes | Descriptor object used to configure node data, edge data, color/scale state, bounds, and render behavior. |

## Returns
`NodeLink` - Graph object using the supplied node/edge sources, ownership rules, bounds, and visual settings.

## Type Details
### NodeLinkDescriptor

```ts
type NodeLinkDescriptor = {
    nodeCount?: number;
    nodePositions?: Float32Array;
    nodePositionsStride?: 3 | 4;
    nodeScalars?: Float32Array;
    nodeColors?: Float32Array;
    nodeRadii?: Float32Array;
    nodeRadiiStride?: 3 | 4;
    nodePositionsBuffer?: GPUBuffer | { buffer: GPUBuffer };
    nodeScalarsBuffer?: GPUBuffer | { buffer: GPUBuffer };
    nodeColorsBuffer?: GPUBuffer | { buffer: GPUBuffer };
    nodeRadiiBuffer?: GPUBuffer | { buffer: GPUBuffer };
    wasmNodePositions?: WasmMemoryView<Float32Array>;
    wasmNodeScalars?: WasmMemoryView<Float32Array>;
    wasmNodeColors?: WasmMemoryView<Float32Array>;
    wasmNodeRadii?: WasmMemoryView<Float32Array>;
    wasmNodeCapacity?: number;
    edgeCount?: number;
    edges?: Uint16Array | Uint32Array;
    edgeScalars?: Float32Array;
    edgeColors?: Float32Array;
    edgesBuffer?: GPUBuffer | { buffer: GPUBuffer };
    edgeScalarsBuffer?: GPUBuffer | { buffer: GPUBuffer };
    edgeColorsBuffer?: GPUBuffer | { buffer: GPUBuffer };
    wasmEdges?: WasmMemoryView<Uint32Array>;
    wasmEdgeScalars?: WasmMemoryView<Float32Array>;
    wasmEdgeColors?: WasmMemoryView<Float32Array>;
    wasmEdgeCapacity?: number;
    nodeGeometryMode?: NodeLinkNodeGeometryMode;
    edgeGeometryMode?: NodeLinkEdgeGeometryMode;
    nodeColorMode?: NodeLinkColorMode;
    edgeColorMode?: NodeLinkColorMode;
    nodeScaleTransform?: ScaleTransformDescriptor;
    edgeScaleTransform?: ScaleTransformDescriptor;
    nodeColormap?: NodeLinkColormap | Colormap;
    edgeColormap?: NodeLinkColormap | Colormap;
    nodeSolidColor?: Color4;
    edgeSolidColor?: Color4;
    nodeSize?: number;
    minPointSize?: number;
    maxPointSize?: number;
    pointSizeAttenuation?: number;
    edgeSize?: number;
    opacity?: number;
    lit?: boolean;
    blendMode?: BlendMode;
    cullMode?: CullMode;
    depthWrite?: boolean;
    depthTest?: boolean;
    boundsMin?: [number, number, number];
    boundsMax?: [number, number, number];
    boundsCenter?: [number, number, number];
    boundsRadius?: number;
    visible?: boolean;
    name?: string;
    keepCPUData?: boolean;
    ownBuffers?: boolean;
    ndShape?: number[];
};
```

External node and edge GPU buffers are borrowed by default. `ownBuffers: true` transfers their destruction responsibility to the nodelink. Setter-level `ownBuffer: true` can transfer an individual replacement buffer. CPU/Wasm inputs upload lazily; external buffers are used directly.

#### Node Data Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `nodePositions` | `Float32Array` | No | CPU-array path for node positions. Data is grouped per node with `nodePositionsStride` 3 or 4. |
| `nodePositionsStride` | <code>3 &#124; 4</code> | No | Tuple width for `nodePositions`. Use `3` for packed XYZ or `4` if your source already includes padding. |
| `nodeScalars` | `Float32Array` | No | One scalar per node for `nodeColorMode: "scalar"` and node legends. |
| `nodeColors` | `Float32Array` | No | Packed per-node RGBA float tuples for `nodeColorMode: "rgba"`. |
| `nodeRadii` | `Float32Array` | No | Packed per-node radii or axis scales. CPU arrays accept stride 3 or 4 through `nodeRadiiStride`. |
| `nodeRadiiStride` | <code>3 &#124; 4</code> | No | Tuple width for `nodeRadii`. |
| `nodePositionsBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer for node positions. When this path is used, `nodeCount` is required. Author the buffer as packed vec4 float tuples per node. |
| `nodeScalarsBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer with one float scalar per node. |
| `nodeColorsBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer with packed RGBA float tuples per node. |
| `nodeRadiiBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer for node radii or axis scales, authored as packed vec4 float tuples per node. |
| `nodeCount` | `number` | No | Node count for external-buffer workflows. It is required when `nodePositionsBuffer` is supplied. |
| `wasmNodePositions`, `wasmNodeScalars`, `wasmNodeColors`, `wasmNodeRadii` | `WasmMemoryView<Float32Array>` | No | Borrowed node channels refreshed explicitly after producer writes. |
| `wasmNodeCapacity` | `number` | No | Initial grow-only GPU capacity hint for Wasm-backed node channels. |

#### Edge Data Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `edges` | <code>Uint16Array &#124; Uint32Array</code> | No | CPU-array path for connectivity. Each edge is a pair of node indices `[src, dst]`. |
| `edgeScalars` | `Float32Array` | No | One scalar per edge for `edgeColorMode: "scalar"` and edge legends. |
| `edgeColors` | `Float32Array` | No | Packed per-edge RGBA float tuples for `edgeColorMode: "rgba"`. |
| `edgesBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer for connectivity. Author it as packed `u32` source/destination pairs. When this path is used, `edgeCount` is required. |
| `edgeScalarsBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer with one float scalar per edge. |
| `edgeColorsBuffer` | <code>GPUBuffer &#124; { buffer: GPUBuffer }</code> | No | External GPU buffer with packed RGBA float tuples per edge. |
| `edgeCount` | `number` | No | Edge count for external-buffer workflows. This counts edge pairs, not raw buffer elements. |
| `wasmEdges` | `WasmMemoryView<Uint32Array>` | No | Borrowed packed source/destination index pairs. |
| `wasmEdgeScalars`, `wasmEdgeColors` | `WasmMemoryView<Float32Array>` | No | Borrowed edge scalar or RGBA channels. |
| `wasmEdgeCapacity` | `number` | No | Initial grow-only GPU capacity hint for Wasm-backed edge channels. |

#### Visual Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `nodeGeometryMode` | `NodeLinkNodeGeometryMode` | No | Node rendering mode: `points`, `spheres`, `ellipsoids`, or `cubes`. |
| `edgeGeometryMode` | `NodeLinkEdgeGeometryMode` | No | Edge rendering mode: `lines` or `cylinders`. |
| `nodeColorMode`, `edgeColorMode` | `NodeLinkColorMode` | No | Per-component color source. Use `"rgba"` for direct colors, `"scalar"` for scale/colormap mapping, or `"solid"` for one uniform color. |
| `nodeScaleTransform`, `edgeScaleTransform` | `ScaleTransformDescriptor` | No | Independent scalar mapping descriptors for nodes and edges. |
| `nodeColormap`, `edgeColormap` | <code>NodeLinkColormap &#124; Colormap</code> | No | Independent node and edge colormaps for scalar color mode. |
| `nodeSolidColor`, `edgeSolidColor` | `Color4` | No | Uniform colors used by `"solid"` color mode. |
| `nodeSize` | `number` | No | Global node size multiplier. |
| `minPointSize`, `maxPointSize`, `pointSizeAttenuation` | Numbers | No | Point-mode size controls for screen-facing node rendering. |
| `edgeSize` | `number` | No | Edge thickness control. |
| `opacity`, `lit`, `blendMode`, `depthWrite`, `depthTest`, `cullMode` | Render controls | No | Visibility, shading, blending, depth, and culling controls for the whole NodeLink. |

#### Bounds and Metadata Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `boundsMin`, `boundsMax`, `boundsCenter`, `boundsRadius` | Bounds fields | No | Optional explicit bounds. These are especially useful when node positions live only in external GPU buffers or when CPU arrays are dropped after upload. |
| `visible` | `boolean` | No | Scene visibility flag. |
| `name` | `string` | No | Optional scene lookup name. |
| `keepCPUData` | `boolean` | No | Retains CPU-side arrays after upload. This is the simplest way to keep richer picking payloads available for nodes and edges. |
| `ownBuffers` | `boolean` | No | Transfers destruction responsibility for caller-supplied node and edge GPU buffers. Wasm views remain borrowed. |
| `ndShape` | `number[]` | No | Optional multidimensional shape used to decode node picks into `ndIndex` values. Edge hits keep `ndIndex: null`. |

### NodeLinkNodeGeometryMode

```ts
type NodeLinkNodeGeometryMode = "points" | "spheres" | "ellipsoids" | "cubes";
```

### NodeLinkEdgeGeometryMode

```ts
type NodeLinkEdgeGeometryMode = "lines" | "cylinders";
```

### NodeLinkColorMode

```ts
type NodeLinkColorMode = "rgba" | "scalar" | "solid";
```

### NodeLinkColormap

```ts
type NodeLinkColormap = BuiltinColormapName;
```

### Color4

```ts
type Color4 = [number, number, number, number];
```

### ScaleTransformDescriptor

```ts
type ScaleTransformDescriptor = {
    mode?: ScaleMode;
    clampMode?: ScaleClampMode;
    valueMode?: ScaleValueMode;
    componentCount?: number;
    componentIndex?: number;
    stride?: number;
    offset?: number;
    domainMin?: number;
    domainMax?: number;
    clampMin?: number;
    clampMax?: number;
    percentileLow?: number;
    percentileHigh?: number;
    logBase?: number;
    symlogLinThresh?: number;
    gamma?: number;
    invert?: boolean;
};
```

You can mix source families across independent node and edge channels, but supply at most one CPU array, WebAssembly view, or external GPU buffer for each channel. Competing sources for one channel are unsupported. Counts derive from CPU/WebAssembly primary position or connectivity sources when omitted and are required when the corresponding primary source is an external buffer.

Wasm node positions/colors/radii use four floats per node, node scalars use one; Wasm edges use two `u32` values per edge, edge scalars one float, and edge colors four. The node and edge capacity hints are measured in records. Defaults are point nodes, line edges, scalar Viridis nodes, solid gray edges, opaque/depth-writing rendering, node size `1`, edge size `0.06`, and unlit shading.

Picking distinguishes nodes from edges through `attributes.component` and `attributes.componentIndex`. Node scalar/color and edge scalar/color/endpoints/edge positions depend on retained CPU-side records, so `keepCPUData: true` is the most practical setup when you need rich pick payloads.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const graph = wgpu.createNodeLink({
    nodePositions: new Float32Array([
        -0.8, 0.0, 0.0,
         0.0, 0.7, 0.0,
         0.9, -0.1, 0.0,
         0.1, -0.8, 0.0
    ]),
    nodePositionsStride: 3,
    nodeRadii: new Float32Array([
        0.18, 0.18, 0.18,
        0.24, 0.24, 0.24,
        0.16, 0.16, 0.16,
        0.20, 0.20, 0.20
    ]),
    nodeRadiiStride: 3,
    nodeScalars: new Float32Array([0.12, 0.38, 0.71, 0.54]),
    edges: new Uint16Array([
        0, 1,
        1, 2,
        1, 3
    ]),
    edgeScalars: new Float32Array([0.20, 0.65, 0.45]),
    nodeGeometryMode: "spheres",
    edgeGeometryMode: "cylinders",
    nodeColorMode: "scalar",
    edgeColorMode: "solid",
    nodeColormap: "viridis",
    nodeScaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 },
    edgeScaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 },
    edgeSolidColor: [0.80, 0.84, 0.92, 1.0],
    nodeSize: 1.0,
    edgeSize: 0.08,
    lit: true,
    keepCPUData: true,
    ndShape: [2, 2]
});
```

## See Also
- [createNodeLink#transform](./createnodelink-transform.md)
- [createNodeLink#nodePositionsBuffer](./createnodelink-nodepositionsbuffer.md)
- [WasmGPU.color](./wasmgpu-color.md)
- [createNodeLink#setNodePositions](./createnodelink-setnodepositions.md)
- [createNodeLink#setEdges](./createnodelink-setedges.md)
- [createNodeLink#refreshFromWasm](./createnodelink-refreshfromwasm.md)
- [createNodeLink#count](./createnodelink-count.md)
- [createNodeLink#nodeGeometryMode](./createnodelink-nodegeometrymode.md)
- [createNodeLink#nodeColorMode](./createnodelink-nodecolormode.md)
- [createNodeLink#scaleTransform](./createnodelink-scaletransform.md)
- [createNodeLink#setNodePositions](./createnodelink-setnodepositions.md)
- [createNodeLink#setEdges](./createnodelink-setedges.md)
- [createNodeLink#getNodeRecord](./createnodelink-getnoderecord.md)
- [createNodeLink#upload](./createnodelink-upload.md)
- [createNodeLink#getBounds](./createnodelink-getbounds.md)
- [createScene#add](../world/createscene-add.md)
- [createScene#remove](../world/createscene-remove.md)
- [createScene#getBounds](../world/createscene-getbounds.md)
- [WasmGPU.pick](../interact/wasmgpu-pick.md)
- [WasmGPU.pickRect](../interact/wasmgpu-pickrect.md)
- [WasmGPU.pickLasso](../interact/wasmgpu-picklasso.md)
- [WasmGPU.createPointCloud](./wasmgpu-createpointcloud.md)
- [WasmGPU.createGlyphField](./wasmgpu-createglyphfield.md)
- [color.map.fromStops](./color-map-fromstops.md)
- [createOverlay.legend](../world/createoverlay-legend.md)
