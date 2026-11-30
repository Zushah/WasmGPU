# Mathematics

The mathematics subsystem of WasmGPU provides vectors, matrices, quaternions, and scalar utilities for transforms, camera projections, and other geometric calculations. Use the pointer-based forms for values stored in WebAssembly memory.

## In This Section

- Matrix operations and transforms
- Vector arithmetic and normalization
- Quaternion creation and conversion
- Binary32 and binary64 pointer math through `mat4f`/`mat4d`, `quatf`/`quatd`, and `vec3f`/`vec3d`
- Utility helpers for interpolation and projection math
- Building blocks used by render/world/object APIs

## Overview Video

<video controls preload="metadata" poster="../assets/images/website-video-math.png">
    <source src="../assets/videos/math.mp4" type="video/mp4">
    <track kind="captions" src="../assets/videos/math.vtt" srclang="en" label="English">
</video>

## Suggested Starting Points

- [WasmGPU.math](./wasmgpu-math.md)
- [math.mat4.identity](./math-mat4-identity.md)
- [math.mat4.invert](./math-mat4-invert.md)
- [math.vec3.normalize](./math-vec3-normalize.md)
- [math.quat.mul](./math-quat-mul.md)

Use the sidebar to navigate all math primitives and helpers.
