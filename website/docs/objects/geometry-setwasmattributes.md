# geometry#setWasmAttributes

## Summary

`geometry#setWasmAttributes()` installs or replaces several borrowed WebAssembly vertex and index sources in one call. It refreshes the supplied sources immediately, validates their active ranges, and marks their data for a later `upload()`. Validate producer record counts before calling, since an error in a later channel can leave earlier changes applied.

## Syntax

```ts
Geometry.setWasmAttributes(sources: GeometryWasmSources, options?: GeometryWasmAttributeSetOptions): void
```

## Parameters

```ts
type GeometryWasmSources = {
    positions?: WasmMemoryView<Float32Array> | null;
    normals?: WasmMemoryView<Float32Array> | null;
    tangents?: WasmMemoryView<Float32Array> | null;
    colors?: WasmMemoryView<Float32Array> | null;
    uvs?: WasmMemoryView<Float32Array> | null;
    uvs1?: WasmMemoryView<Float32Array> | null;
    joints?: WasmMemoryView<Uint16Array> | null;
    weights?: WasmMemoryView<Float32Array> | null;
    joints1?: WasmMemoryView<Uint16Array> | null;
    weights1?: WasmMemoryView<Float32Array> | null;
    indices?: WasmMemoryView<Uint32Array> | null;
};

type GeometryWasmAttributeSetOptions = {
    vertexCount?: number;
    indexCount?: number;
    capacity?: number;
    vertexCapacity?: number;
    indexCapacity?: number;
    keepCPUData?: boolean;
    recomputeBounds?: boolean;
};
```

An omitted source property preserves that channel. An explicit `null` detaches it and removes its WasmGPU-managed GPU copy. `vertexCapacity` and `indexCapacity` override the shared `capacity` hint for their respective channel families; capacity hints do not change the active counts.

## Data layout and validation

Vertex channels contain one tightly packed record per vertex:

| Channel | View element type | Elements per vertex |
| --- | --- | ---: |
| `positions`, `normals` | `f32` | 3 |
| `tangents`, `colors` | `f32` | 4 |
| `uvs`, `uvs1` | `f32` | 2 |
| `joints`, `joints1` | `u16` | 4 |
| `weights`, `weights1` | `f32` | 4 |
| `indices` | `u32` | 1 per index |

When `vertexCount` is omitted and positions are attached, their complete records determine the active vertex count. Otherwise the current vertex count is retained. When `indexCount` is omitted, the index view length determines it. Every attached channel must cover its active count. Joint and weight channels are supplied as matching pairs; the second pair is optional.

A CPU array and WebAssembly view cannot both supply the same channel. WebAssembly positions are not supported for geometry with morph targets.

## Ownership, refresh, and upload

The geometry borrows each `WasmMemoryView` and never frees its WebAssembly allocation. `keepCPUData` optionally retains copies of active records for CPU access. With `recomputeBounds: true`, non-explicit bounds are recomputed from active positions; explicitly supplied bounds remain unchanged.

After the producer writes new data or changes exported pointer/length metadata, call `refreshFromWasm()` before relying on retained CPU data or bounds. Refreshing does not transfer data to WebGPU. `upload(device)` copies dirty active ranges into buffers owned by the geometry.

## Example

Attach separate position and index ranges from a producer's WebAssembly memory. The capacity hints reserve GPU space for future records.

```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const geometry = wgpu.geometry.box(1, 1, 1);
const memory = new WebAssembly.Memory({ initial: 1 });
const producer = wgpu.webassembly.fromMemory(memory);
/** @type {import("@zushah/wasmgpu").WasmMemoryView<Float32Array>} */
const positions = producer.view({ ptr: 0, length: 12, dtype: "f32" });
/** @type {import("@zushah/wasmgpu").WasmMemoryView<Uint32Array>} */
const indices = producer.view({ ptr: 48, length: 6, dtype: "u32" });
positions.array().set([0, 0, 0, 1, 0, 0, 0, 1, 0]);
indices.array().set([0, 1, 2]);
geometry.setWasmAttributes({ positions, normals: null, uvs: null, indices }, {
    vertexCount: 3,
    indexCount: 3,
    vertexCapacity: 4,
    indexCapacity: 6,
    recomputeBounds: true
});

positions.array().set([1, 1, 0], 9);
indices.array().set([1, 3, 2], 3);
geometry.refreshFromWasm({ vertexCount: 4, indexCount: 6, recomputeBounds: true });
geometry.upload(wgpu.gpu.device);
geometry.destroy();
wgpu.destroy();
```

## See Also
- [geometry#setWasmColors](./geometry-setwasmcolors.md)

- [geometry#refreshFromWasm](./geometry-refreshfromwasm.md)
- [geometry#refreshWasmVertices](./geometry-refreshwasmvertices.md)
- [geometry#setWasmIndices](./geometry-setwasmindices.md)
- [geometry#clearWasmSources](./geometry-clearwasmsources.md)
- [geometry#upload](./geometry-upload.md)
