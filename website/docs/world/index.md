# World

The world subsystem of WasmGPU organizes renderable objects in scenes and defines how to view them. Use cameras to frame a scene, lights to illuminate it, and overlays to add spatial references and data legends.

## In This Section

- Perspective and orthographic camera workflows
- Ambient, directional, point, and spot light APIs
- Overlay systems with grids, axis triads, and legends that follow a scene object's scale and colormap
- Scene query, bounds, and traversal helpers
- Visibility-oriented scene inspection

## Overview Video

<video controls preload="metadata" poster="../assets/images/website-video-world.png">
    <source src="../assets/videos/world.mp4" type="video/mp4">
    <track kind="captions" src="../assets/videos/world.vtt" srclang="en" label="English">
</video>

## Suggested Starting Points

- [WasmGPU.createCamera](./wasmgpu-createcamera.md)
- [WasmGPU.createLight](./wasmgpu-createlight.md)
- [WasmGPU.createOverlay](./wasmgpu-createoverlay.md)
- [WasmGPU.createScene](./wasmgpu-createscene.md)
- [createCamera.perspective](./createcamera-perspective.md)
- [createCamera.perspective#autoAspect](./createcamera-perspective-autoaspect.md)
- [createCamera#setWorldPosition](./createcamera-setworldposition.md)
- [createLight.directional](./createlight-directional.md)
- [createLight.spot](./createlight-spot.md)
- [createOverlay.system](./createoverlay-system.md)
- [createOverlay.legend](./createoverlay-legend.md)

Use the sidebar to browse all world-related APIs.
