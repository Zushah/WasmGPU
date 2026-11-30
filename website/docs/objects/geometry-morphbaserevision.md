# geometry#morphBaseRevision

## Summary
geometry#morphBaseRevision changes whenever base vertex or index data used by morph deformation is replaced or refreshed.

## Syntax
```ts
Geometry.morphBaseRevision: number
```

## Parameters
This read-only property does not take parameters.

## Returns
`number` - Current unsigned 32-bit morph-base revision.

## Type Details
The counter advances when base positions, normals, colors, or indices are replaced or refreshed through the public geometry update paths. It wraps with unsigned 32-bit arithmetic, so compare it for equality rather than ordering or elapsed-change counts.

## Example
Keep a copy of the morph base and refresh it after the WebAssembly producer changes the positions.

```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);
const memory = new WebAssembly.Memory({ initial: 1 });
const producer = wgpu.webassembly.fromMemory(memory);
/** @type {import("@zushah/wasmgpu").WasmMemoryView<Float32Array>} */
const positions = producer.view({ ptr: 0, length: 9, dtype: "f32" });
positions.array().set([0, 0, 0, 1, 0, 0, 0, 1, 0]);
const geometry = wgpu.geometry.custom({ wasmPositions: positions });

let cachedMorphData = geometry.getMorphBaseChannel("positions").slice();
const before = geometry.morphBaseRevision;
positions.array()[3] = 2;
geometry.refreshFromWasm();

if (geometry.morphBaseRevision !== before) {
    cachedMorphData = geometry.getMorphBaseChannel("positions").slice();
}
console.log(cachedMorphData[3]); // 2
geometry.destroy();
wgpu.destroy();
```

## Notes
Use this revision only to detect whether morph-base data changed. It wraps as an unsigned 32-bit counter and does not identify a global geometry version.

## See Also
- [geometry#getMorphBaseChannel](./geometry-getmorphbasechannel.md)
- [geometry#getMorphIndices](./geometry-getmorphindices.md)
- [geometry.custom](./geometry-custom.md)
