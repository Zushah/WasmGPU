# WasmGPU.pick

## Summary
WasmGPU.pick performs a single-pixel picking query in canvas space and returns the nearest hit at that pixel.
Use it for click selection, hover probes, and annotation placement workflows.
The query runs asynchronously and resolves to `null` when nothing pickable is under the cursor.

## Syntax
```ts
WasmGPU.pick(scene: Scene, camera: Camera, x: number, y: number, opts?: PickQuery): Promise<PickResult | null>
const hit = await wgpu.pick(scene, camera, x, y, opts);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `scene` | `Scene` | Yes | Scene to query; visible supported objects are prepared for a dedicated pick pass, so a prior `render()` call is not required. |
| `camera` | `Camera` | Yes | Camera used to project the pick ray into the scene. |
| `x` | `number` | Yes | Canvas-space X coordinate in CSS pixels. |
| `y` | `number` | Yes | Canvas-space Y coordinate in CSS pixels. |
| `opts` | `PickQuery` | No | Optional flags, primarily whether hit attributes are included in the result payload. |

## Returns
`Promise<PickResult | null>` - Resolves to one hit record or `null` when no object is picked.

## Type Details
```ts
type PickQuery = {
    includeAttributes?: boolean; // default: true
};

type PickResult = PickHit;

type PickHit = {
    kind:
        | "mesh"
        | "pointcloud"
        | "glyphfield"
        | "nodelink"
        | "splatfield"
        | "latticespace";
    object:
        | Mesh
        | PointCloud
        | GlyphField
        | NodeLink
        | SplatField
        | LatticeSpace;
    objectId: number;
    elementIndex: number;
    worldPosition: [number, number, number];
    ndIndex: number[] | null;
    attributes: {
        scalar?: number | null;
        vector?: [number, number, number, number] | null;
        packedPoint?: [number, number, number, number] | null;
        position?: [number, number, number] | null;
        rotation?: [number, number, number, number] | null;
        scale?: [number, number, number] | null;
        opacity?: number | null;
        packedSplat?: [number, number, number, number] | null;
        sphericalHarmonicsDegree?: 0 | 1 | 2 | 3 | null;
        sphericalHarmonics?: number[] | null;
        component?: "node" | "edge" | null;
        componentIndex?: number | null;
        color?: [number, number, number, number] | null;
        edgeEndpoints?: [number, number] | null;
        edgePositions?: [number, number, number, number, number, number] | null;
    } | null;
};
```

Nodelink hits use the same `PickHit` envelope as meshes, point clouds, and glyph fields. When `includeAttributes` is true, `attributes.component` and `attributes.componentIndex` tell you whether the hit came from a node or an edge. Node hits can expose scalar/color data, and edge hits can expose scalar/color plus edge endpoints and endpoint positions when matching CPU-side nodelink records are still available. Node hits can also decode `ndIndex` from `ndShape`; edge hits return `ndIndex: null`.

Mesh-element picking requires the WebGPU `primitive-index` feature. Check `wgpu.gpu.device.features` when enabling mesh picking on an adapter.

Splatfield hits use the nearest rendered footprint and can return position, rotation, scale, opacity, direct color, and SH data when CPU records were retained. Latticespace hits identify the exact cell, return its spatial index as `ndIndex`, and can expose scalar, four-component vector, and color data. Missing retained records produce `attributes: null` or nullable fields without preventing the geometric hit.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const scene = wgpu.createScene([0.02, 0.03, 0.05]);
const camera = wgpu.createCamera.perspective({ fov: 60, aspect: canvas.clientWidth / canvas.clientHeight, near: 0.1, far: 1000 });
camera.transform.setPosition(0, 0, 3);
camera.lookAt(0, 0, 0);
const controls = wgpu.createControls.orbit(camera, canvas, { target: [0, 0, 0], zoomOnCursor: true });
scene.add(wgpu.createPointCloud({
    data: new Float32Array([0, 0, 0, 1]),
    colors: new Float32Array([0.2, 0.6, 0.95, 1]),
    basePointSize: 12,
    scaleTransform: {},
    keepCPUData: true
}));

wgpu.run((dt) => {
    controls.update(dt);
    wgpu.render(scene, camera);
});

canvas.addEventListener("click", async (event) => {
    const rect = canvas.getBoundingClientRect();
    const hit = await wgpu.pick(scene, camera, event.clientX - rect.left, event.clientY - rect.top, { includeAttributes: true });
    console.log(hit ? { objectId: hit.objectId, index: hit.elementIndex, world: hit.worldPosition } : "no hit");
});
```

## See Also
- [WasmGPU.pickRect](./wasmgpu-pickrect.md)
- [WasmGPU.pickLasso](./wasmgpu-picklasso.md)
- [WasmGPU.createSelectionStore](./wasmgpu-createselectionstore.md)
- [WasmGPU.createNodeLink](../objects/wasmgpu-createnodelink.md)
- [WasmGPU.createSplatField](../objects/wasmgpu-createsplatfield.md)
- [WasmGPU.createLatticeSpace](../objects/wasmgpu-createlatticespace.md)
- [createAnnotation.toolkit](./createannotation-toolkit.md)
