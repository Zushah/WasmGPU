# Interoperability

The interoperability subsystem of WasmGPU connects the engine to WebAssembly memory, NumPy arrays, and WebGPU resources. Use arenas to manage allocations in the engine’s WebAssembly memory, borrow views into other modules, transfer arrays through Pyodide, or describe bindings for GPU resources.

## In This Section

- Built-in driver memory views and shared-memory checks
- Frame arena scratch allocation and epoch-based lifetime rules
- Heap arena allocation with deterministic backing-block release
- External WebAssembly module memory access through `WasmModule` and `WasmMemoryView`
- Borrowed `WasmMemoryView` upload sources for geometry and scientific objects
- Bidirectional Python transfers for strided NumPy arrays
- Declarative WebGPU layout and binding-resource normalization

## Overview Video

<video controls preload="metadata" poster="../assets/images/website-video-interop.png">
    <source src="../assets/videos/interop.mp4" type="video/mp4">
    <track kind="captions" src="../assets/videos/interop.vtt" srclang="en" label="English">
</video>

## Suggested Starting Points

- [WasmGPU.driver](./wasmgpu-driver.md)
- [WasmGPU.frameArena](./wasmgpu-framearena.md)
- [WasmGPU.createHeapArena](./wasmgpu-createheaparena.md)
- [WasmGPU.webassembly](./wasmgpu-webassembly.md)
- [WasmGPU.python](./wasmgpu-python.md)
- [WasmGPUInterop](./wasmgpuinterop.md)
- [initWebAssembly](./initwebassembly.md)
- [WasmGPU.webgpu](./wasmgpu-webgpu.md)

Use the sidebar for the complete interop API reference.
