# Render

The render subsystem of WasmGPU creates and configures the engine, drives the frame loop, and draws scenes. Use transforms to position objects, warmup to prepare rendering resources, and frame statistics to inspect rendering and culling.

## In This Section

- Creating and initializing a `WasmGPU` instance
- Prebuilding render resources before the first visible frame
- Driving and stopping render loops
- Directional shadow configuration through `WasmGPU.effects.shadows`
- Frame submission, depth ordering, culling, and post-processing
- Performance and culling statistics
- Transform graph operations

## Overview Video

<video controls preload="metadata" poster="../assets/images/website-video-render.png">
    <source src="../assets/videos/render.mp4" type="video/mp4">
    <track kind="captions" src="../assets/videos/render.vtt" srclang="en" label="English">
</video>

## Suggested Starting Points

- [WasmGPU.create](./wasmgpu-create.md)
- [WasmGPU.warmup](./wasmgpu-warmup.md)
- [createSplatField#markDataDirty](../objects/createsplatfield-markdatadirty.md)
- [WasmGPU.render](./wasmgpu-render.md)
- [WasmGPU.run](./wasmgpu-run.md)
- [WasmGPU.cullingStats](./wasmgpu-cullingstats.md)
- [WasmGPU.effects](./wasmgpu-effects.md)
- [effects.shadows](./effects-shadows.md)
- [WasmGPU.createTransform](./wasmgpu-createtransform.md)

Use the sidebar to browse the full API list in this section.
