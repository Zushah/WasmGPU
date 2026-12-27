# WasmGPU Architecture

Latest commit: Sunday, December 27, 2026, [**`current`**](https://github.com/Zushah/WasmGPU/commit/HEAD).

Parent commit: Sunday, December 27, 2026, [**`50e6cbb`**](https://github.com/Zushah/WasmGPU/commit/50e6cbb).

Latest release: Monday, November 30, 2026, [**`v0.11.0`**](https://github.com/Zushah/WasmGPU/releases/tag/v0.11.0).

## Contents

- [1. Architecture](#1-architecture)
  - [1.1. Architecture diagram](#11-architecture-diagram)
  - [1.2. Public API surface](#12-public-api-surface)
  - [1.3. Runtime creation and frame loop](#13-runtime-creation-and-frame-loop)
  - [1.4. WebGPU engine](#14-webgpu-engine)
  - [1.5. Scene and object model](#15-scene-and-object-model)
  - [1.6. Transforms](#16-transforms)
  - [1.7. Geometry, materials, textures, and colors](#17-geometry-materials-textures-and-colors)
  - [1.8. Pointcloud, glyphfield, nodelink, splatfield, and latticespace data](#18-pointcloud-glyphfield-nodelink-splatfield-and-latticespace-data)
  - [1.9. Lights, cameras, and controls](#19-lights-cameras-and-controls)
  - [1.10. Rendering pipeline](#110-rendering-pipeline)
  - [1.11. Browser runtime resources](#111-browser-runtime-resources)
  - [1.12. Picking, overlays, and annotations](#112-picking-overlays-and-annotations)
  - [1.13. Compute and ndarray systems](#113-compute-and-ndarray-systems)
  - [1.14. Scaling service](#114-scaling-service)
  - [1.15. Rendering effects](#115-rendering-effects)
  - [1.16. Asset loading and glTF import](#116-asset-loading-and-gltf-import)
  - [1.17. Animating, skinning, and morphing](#117-animating-skinning-and-morphing)
  - [1.18. Python interop](#118-python-interop)
  - [1.19. WebAssembly driver](#119-webassembly-driver)
  - [1.20. Shader organization](#120-shader-organization)
  - [1.21. Per-frame work and performance-sensitive paths](#121-per-frame-work-and-performance-sensitive-paths)
  - [1.22. Visible invariants](#122-visible-invariants)
- [2. Codebase](#2-codebase)
  - [2.1. Public API and entry points](#21-public-api-and-entry-points)
  - [2.2. Runtime and renderer](#22-runtime-and-renderer)
  - [2.3. Scene and world objects](#23-scene-and-world-objects)
  - [2.4. Graphics data](#24-graphics-data)
  - [2.5. Compute, ndarray, and scaling](#25-compute-ndarray-and-scaling)
  - [2.6. Asset loading and glTF](#26-asset-loading-and-gltf)
  - [2.7. Overlays and annotations](#27-overlays-and-annotations)
  - [2.8. Python, WebAssembly, and WebGPU interop](#28-python-webassembly-and-webgpu-interop)
  - [2.9. Rust driver](#29-rust-driver)
  - [2.10. WGSL shaders](#210-wgsl-shaders)
  - [2.11. Examples](#211-examples)
  - [2.12. Tests](#212-tests)
  - [2.13. Benchmarks](#213-benchmarks)
  - [2.14. Documentation and website](#214-documentation-and-website)
  - [2.15. Build, generated, and release files](#215-build-generated-and-release-files)
  - [2.16. Assets and repository metadata](#216-assets-and-repository-metadata)
- [3. Guidelines](#3-guidelines)
  - [3.1. Start with local context](#31-start-with-local-context)
  - [3.2. Code style and formatting](#32-code-style-and-formatting)
  - [3.3. Public API behavior](#33-public-api-behavior)
  - [3.4. TypeScript changes](#34-typescript-changes)
  - [3.5. Rust changes](#35-rust-changes)
  - [3.6. WGSL changes](#36-wgsl-changes)
  - [3.7. Memory and per-frame work](#37-memory-and-per-frame-work)
  - [3.8. Examples, documentation, and release-facing files](#38-examples-documentation-and-release-facing-files)
  - [3.9. Generated files and release artifacts](#39-generated-files-and-release-artifacts)
  - [3.10. Validation commands](#310-validation-commands)
  - [3.11. Commit messages](#311-commit-messages)
  - [3.12. Updating this file](#312-updating-this-file)

## 1. Architecture

### 1.1. Architecture diagram

```mermaid
flowchart LR
    subgraph API["Public API"]
        APP["User Application"]
        ENG["WasmGPU"]
        FAC["Factory surface: scene, camera, controls, light, effects, geometry, material, color, texture, mesh, pointcloud, glyphfield, nodelink, splatfield, latticespace, asset import, animation, overlay, annotation, interop"]
    end

    subgraph WGPU["WebGPU Engine"]
        LOOP["Frame loop"]
        REND["Renderer"]
        EFF["Effects facade"]
        SCALE["Scaling service"]
        OVER["Overlay framework"]
        ANNO["Annotation toolkit"]
        PICK["Picking utility"]
        COMP["Compute subsystem"]
        CBUF["Buffer resource manager"]
        CPIP["Pipeline controller"]
        CDIS["Dispatch workgroup planner"]
        CKER["Kernels library"]
        CND["N-dimensional array model, views, & transformations for CPU & GPU memory"]
        CREAD["Asynchronous readback ring"]
        CSCR["Scratch allocator"]
    end

    subgraph DATA["Object & Data Model"]
        SCN["Scene"]
        TSTORE["Transform store in SoA memory"]
        MESH["Mesh with geometry, material, texture, morphing, & skinning"]
        PGN["Pointcloud, glyphfield, nodelink, splatfield, & latticespace"]
        CMAP["Color maps, palettes, & conversions"]
        SKIN["Skinning instance data"]
        ASTORE["Annotation store"]
        ALOAD["Loader for glTF 2.0 asset data"]
        ADEC["Accessor decoding & data conversion"]
        AIMP["Importer from asset data to scene resources"]
        AMETA["Imported nodes, metadata, variants, cameras, & lights"]
        GINT["WebGPU interop"]
        WINT["WebAssembly interop"]
        PYINT["Python interop"]
    end

    subgraph WASM["WebAssembly Driver"]
        WHEAP["Heap allocation for persistent typed memory"]
        WFRAME["Frame arena for transient typed memory"]
        WTRANS["Transform propagation"]
        WMATH["Matrix, vector, & quaternion mathematics"]
        WND["N-dimensional array indexing, stride-offsetting, strided gathering, casting, padding, normalization, resampling, & reduction"]
        WNORM["Mesh normal generation"]
        WGLTF["glTF accessor decoding, sparse patching, & numeric conversion"]
        WANIM["Animation sampling & joint matrix generation"]
        WBOUNDS["Bounds computation"]
        WCULL["Frustum culling"]
    end

    subgraph GPU["Browser Resources"]
        DEV["Graphics device & queue"]
        CACHE["Pipeline cache & bindgroup cache"]
        RES["Buffers, textures, & samplers"]
        RPASS["Render passes for opaques, transparents, transmissions, effects, post-processing, & interaction"]
        CPASS["Compute passes for kernels"]
    end

    classDef darkblue fill:#4E79FF,stroke:#0B2B8F,stroke-width:2px,color:#06153D;
    classDef green fill:#22D37D,stroke:#0A6D3C,stroke-width:2px,color:#04311A;
    classDef lightblue fill:#17C9FF,stroke:#005E80,stroke-width:2px,color:#022433;
    classDef yellow fill:#FFB238,stroke:#9A4D00,stroke-width:2px,color:#5A2C00;
    classDef purple fill:#B18AFF,stroke:#5A2FA6,stroke-width:2px,color:#2E165E;
    classDef pink fill:#FF5EA8,stroke:#9A2E62,stroke-width:2px,color:#4D1532;

    class APP,ENG,FAC darkblue;
    class LOOP,REND,EFF,SCALE,OVER,ANNO,PICK green;
    class COMP,CBUF,CPIP,CDIS,CKER,CND,CREAD,CSCR lightblue;
    class SCN,TSTORE,MESH,PGN,CMAP,SKIN,ASTORE,ALOAD,ADEC,AIMP,AMETA,GINT,WINT,PYINT yellow;
    class WHEAP,WFRAME,WTRANS,WMATH,WND,WNORM,WGLTF,WANIM,WBOUNDS,WCULL purple;
    class DEV,CACHE,RES,RPASS,CPASS pink;

    APP --> ENG
    ENG --> FAC
    ENG --> LOOP
    ENG --> REND
    ENG --> COMP
    ENG --> SCALE
    ENG --> OVER
    ENG --> ANNO
    ENG --> PYINT
    FAC --> SCN
    FAC --> TSTORE
    FAC --> EFF
    FAC --> MESH
    FAC --> PGN
    FAC --> ALOAD
    FAC --> AIMP
    FAC --> GINT
    FAC --> WINT

    SCN --> MESH
    SCN --> PGN
    MESH --> TSTORE
    PGN --> TSTORE
    SKIN --> MESH
    ALOAD --> ADEC
    ADEC --> AIMP
    AIMP --> SCN
    AIMP --> MESH
    AIMP --> SKIN
    AIMP --> AMETA
    CMAP --> MESH
    CMAP --> PGN
    SCALE --> CMAP
    SCALE --> PGN

    LOOP --> REND
    LOOP --> WFRAME
    REND --> DEV
    REND --> CACHE
    REND --> RES
    REND --> RPASS
    REND --> EFF
    EFF --> RPASS
    REND --> PICK
    REND --> SCN
    REND --> TSTORE
    REND --> WCULL
    REND --> WBOUNDS
    PICK --> RPASS
    OVER --> SCN
    ANNO --> ASTORE
    ANNO --> PICK
    ANNO --> SCN

    COMP --> CBUF
    COMP --> CPIP
    COMP --> CDIS
    COMP --> CKER
    COMP --> CND
    COMP --> CREAD
    COMP --> CSCR
    CPIP --> GINT
    MESH --> GINT
    GINT -.-> RES
    CBUF --> RES
    CPIP --> CPASS
    CDIS --> CPASS
    CKER --> CPASS
    CKER --> CSCR
    CKER --> CND
    CND --> CBUF
    CND --> CPIP
    CND --> CPASS
    CND --> CSCR
    CREAD --> RES
    CSCR --> RES
    CPASS --> DEV

    TSTORE -.-> WTRANS
    MESH -.-> WNORM
    SCN -.-> WBOUNDS
    MESH -.-> WBOUNDS
    PGN -.-> WBOUNDS
    ADEC -.-> WGLTF
    SKIN -.-> WANIM
    CND -.-> WND
    REND -.-> WFRAME
    REND -.-> WMATH
    COMP -.-> WHEAP
    WINT -.-> CBUF
    PYINT --> COMP
    PYINT --> CND
    PYINT --> CREAD
    WHEAP -.-> RES
    WFRAME -.-> RES
```

This diagram describes the current source tree, including [unreleased work](https://github.com/Zushah/WasmGPU/compare/v0.11.0...main) after [v0.11.0](https://github.com/Zushah/WasmGPU/releases/tag/v0.11.0). Solid arrows indicate creation, ownership, stored references, or call direction. Dashed arrows indicate data movement through WebAssembly memory or WebGPU resources.

### 1.2. Public API surface

The public API is exported from `./typescript/index.ts`. It exports the `WasmGPU` class, the renderer, compute helpers including the type of the per-instance `compute.ndarray` namespace, scaling helpers, world objects, graphics objects, glTF helpers, rendering effects, overlay and annotation types, Python interop, WebAssembly interop, WebGPU interop, and math helpers.

Applications normally enter through `WasmGPU.create(canvas, descriptor)` in `./typescript/core/engine.ts`. The runtime initializes WebAssembly, creates a WebGPU renderer, constructs the compute subsystem, and exposes factories for scenes, cameras, controls, geometry, materials, colors, textures, meshes, pointclouds, glyphfields, nodelinks, splatfields, latticespaces, lights, effects, glTF loading, animation, overlays, and annotations.

The public API reads and writes data owned by the objects it creates. For example, a `Mesh` owns a transform, references geometry and material objects, and may own skin or morph runtime state. `Geometry`, `PointCloud`, `GlyphField`, `NodeLink`, `SplatField`, and `LatticeSpace` keep CPU-side records for external WebAssembly memory upload paths only when configured to retain CPU data. `PointCloud`, `GlyphField`, `NodeLink`, `SplatField`, and `LatticeSpace` follow an explicit external-buffer ownership model of owning GPU buffers they create internally and destroying caller-supplied external buffers only when constructed with `ownBuffers: true`. `PointCloud` supports setter-level `ownBuffer: true` on point and color buffer replacement, `GlyphField` supports setter-level `ownBuffers: true` on instance-buffer replacement, `NodeLink` supports setter-level `ownBuffer: true` on per-channel node and edge buffer replacement, and `LatticeSpace` supports setter-level `ownBuffer: true` on data and mask buffer replacement. `DataMaterial` handles externally supplied data buffers differently because it does not destroy a `dataBuffer` supplied by the caller.

Before changing exported names, constructor descriptors, or factory return values, inspect `./typescript/index.ts`, `./typescript/core/engine.ts`, `./tests/*.test.js`, and the examples under `./examples/`. Public API changes often require updates to examples and release-facing documentation when preparing a release.

### 1.3. Runtime creation and frame loop

Runtime creation starts in `./typescript/core/engine.ts`. `WasmGPU.create()` calls `initWebAssembly()` from `./typescript/wasm/index.ts`, then calls `Renderer.create()` from `./typescript/core/renderer.ts`. It then creates instance-bound `Compute`, `PythonInterop`, and `ScaleService` services, while `createPerformanceStats()` creates the optional `PerformanceStats` display on demand.

The runtime owns:

- the active renderer;
- the compute subsystem;
- the Python interop toolkit;
- the effects facade;
- the scaling service;
- performance stats;
- requestAnimationFrame loop state.

It also exposes accessors from `./typescript/wasm/index.ts` for the WebAssembly driver (`driver`), external WebAssembly interop (`webassembly`), declarative WebGPU interop (`webgpu`), and instance-only Python interop (`python`).

`WasmGPU.run(callback)` starts a browser animation loop. Each frame resets `driver.frame`, the WebAssembly frame arena that belongs to user code, computes timing values, invokes the callback, and records frame statistics. `WasmGPU.render(scene, camera)` delegates to `Renderer.render()`. If the runtime is not inside `run()`, it resets the frame arena before rendering. Picking and warmup never reset it, and the renderer never allocates from it.

`WasmGPU.warmup()` prepares a scene's rendering through the renderer, built-in compute pipelines through `Compute.warmup()`, or both at once. Render warmup is enabled when the call receives a scene, a camera, or a picking request, compute warmup only when `compute` is given, and `render` overrides the former.

`WasmGPU.destroy()` stops the frame loop, destroys any performance stats display, clears the scaling cache, destroys compute resources, and destroys the renderer, which also clears the effects configuration. Contributors changing lifetime behavior should inspect both `./typescript/core/engine.ts` and the resource `destroy()` methods in the objects that can be attached to a scene.

### 1.4. WebGPU engine

The WebGPU engine coordinates the browser-facing parts of the runtime. Its main files are `./typescript/core/engine.ts`, `./typescript/core/renderer.ts`, the internal renderer helper modules under `./typescript/core/`, `./typescript/core/stats.ts`, `./typescript/core/transform.ts`, and the subsystem directories under `./typescript/`.

The engine reads scene objects, transform state, camera state, material state, texture state, compute descriptors, overlay descriptors, and WebAssembly memory views. It mutates cached renderer state, GPU buffers, bind groups, draw lists, pick state, performance counters, per-frame staging memory, and optional occlusion hierarchy resources used by render-only previous-frame occlusion culling.

`./typescript/core/renderer.ts` owns the public `Renderer` class and the renderer-facing orchestration path. It creates the WebGPU adapter, device, queue, context, fallback textures, global buffers, bind group layouts, pipeline caches, shader caches, draw-list pools, WebAssembly scratch memory, pick resources, optional occlusion hierarchy textures and readback slots, and optional SMAA resources. Internal modules under `./typescript/core/` hold the mechanical helper bodies for resources, timing, postprocessing, transmission, shadows, drawlists, pipelines, materials, objects, picking, and occlusion. `Renderer` is the only public runtime renderer class.

`./typescript/core/stats.ts` stores frame timing, GPU timing when timestamp queries are available, and frame counters. `./typescript/core/transform.ts` owns the global transform store and calls Rust functions for transform propagation.

### 1.5. Scene and object model

The scene model is implemented in `./typescript/world/scene.ts`. It defines `SceneObject`, the abstract base class of meshes, pointclouds, glyphfields, nodelinks, splatfields, and latticespaces. The base class owns the transform, name, visibility flag, destroyed state, and scene membership, derives world bounds from each class's local bounds, and gives every class a literal `kind` that identifies its family at runtime and narrows its type. The object modules import the base class at runtime, so `./typescript/world/scene.ts` imports them only as types.

A `Scene` owns one registry of objects keyed by `kind`, an array of lights, and a background color. `add()`, `remove()`, `has()`, `clear()`, `findByName()`, `findAllByName()`, and `traverse()` work on every kind, and the last four accept a `kind` that restricts and narrows them. Readonly getters such as `meshes` and `pointClouds` expose each kind in insertion order, while unrestricted searches and traversals visit the kinds in one fixed order. `revision` changes whenever membership or the material of a member mesh changes, so consumers can tell when state derived from the scene is stale.

The renderer reads visible scene objects through scene getters. It also reads scene lighting data. `Scene.getBounds()` flushes pending transforms and unites the world bounds of its objects in Rust, reading world matrices and mesh bounding boxes in place and copying only the boxes of objects that do not keep one in WebAssembly memory. The scene limits non-ambient lights used for packed lighting data to `MAX_LIGHTS`, currently eight.

Objects in the scene own different data:

- `./typescript/world/mesh.ts`: geometry, material references, optional skin, optional morph runtime state, and shadow caster/receiver flags. Mesh vertex and index data enters the renderer through `Geometry`.
- `./typescript/world/pointcloud.ts`: point data, optional borrowed external WebAssembly memory views, bounds, scale source metadata, colormap state, GPU buffers, uniform buffers, optional CPU records for picking, and per-buffer ownership flags for external point and color buffers.
- `./typescript/world/glyphfield.ts`: glyph geometry, instance data, optional borrowed external WebAssembly memory views, scale source metadata, GPU buffers, uniform buffers, optional CPU records for picking, and per-buffer ownership flags for external instance buffers.
- `./typescript/world/nodelink.ts`: node data, edge data, optional borrowed external WebAssembly memory views, node and edge rendering modes, scale source metadata, GPU buffers, uniform buffers, optional CPU records for picking, and per-buffer ownership flags for external node and edge buffers.
- `./typescript/world/splatfield.ts`: Gaussian splat instance data, optional borrowed external WebAssembly memory views, packed GPU buffers, bounds, optional CPU records for upload and bounds computation, and per-object ownership flags for external buffers.
- `./typescript/world/latticespace.ts`: regular 2D or 3D cell dimensions, X-fastest scalar/vector/RGBA data, optional activity masks, CPU/WebAssembly/GPU source ownership, scale and colormap state, analytic bounds, and retained cell records for picking.

`SceneObject.destroy()` is shared by every kind and harmless when repeated: it removes the object from every scene that contains it, releases the resources of its class, and disposes its transform, and no scene accepts the object afterward. Mesh geometry and materials are reference-counted, so destroying a mesh destroys its morph runtime state, disposes its skin instance, and releases its geometry and material references. `Scene.remove()` and `Scene.clear()` only remove scene references; they do not call `destroy()` on removed objects. `Scene.destroy()` calls `destroy()` on its current objects of every kind, then clears lights. Pointcloud, glyphfield, nodelink, splatfield, and latticespace changes should be checked against renderer draw-list building, object-family culling behavior, GPU buffer ownership, picking paths, overlay legends where applicable, and tests.

### 1.6. Transforms

Transforms are implemented in `./typescript/core/transform.ts` and backed by WebAssembly memory. The global `TransformStore` uses structure-of-arrays storage for positions, rotations, scales, local matrices, world matrices, parent indices, and traversal order.

Each `Transform` object keeps JavaScript-side position, rotation, and scale arrays plus parent/child links. Mutating a transform marks it dirty. The store then calls Rust functions from `./rust/src/transform.rs` through `./typescript/wasm/index.ts` to compose local matrices and update world matrices.

The transform store mutates:

- WebAssembly memory for transform components and matrices;
- parent indices and ordered traversal data;
- dirty sets and free-list state.

Capacity growth allocates and copies replacement structure-of-arrays blocks before releasing the superseded WebAssembly allocations. Capacity-independent temporary vector and quaternion blocks remain attached to the active global store rather than being reallocated during growth. The renderer calls `Transform.updateAll()` before gathering draw lists. Cameras, scene objects, controls, animation clips, and glTF import all write transform data. Contributors changing transform behavior should preserve parent cycle checks, dirty marking, disposal checks, allocation replacement ordering, and the index mapping between TypeScript objects and WebAssembly slots.

### 1.7. Geometry, materials, textures, and colors

Graphics data is implemented under `./typescript/graphics/`.

`./typescript/graphics/geometry.ts` owns vertex arrays, index arrays, optional tangents, RGBA vertex colors, skinning attributes, morph target arrays, GPU vertex and index buffers, bounds, and reference counts. It can also borrow external `WasmMemoryView` sources for mesh vertex attributes, colors, and indices, explicitly refresh them, and upload active ranges into geometry-owned GPU buffers without owning or freeing the external WebAssembly memory. `update()` replaces CPU-sourced vertex channels and indices of an unchanged size in place, either completely or not at all, and refreshes computed bounds but never explicit ones. It does not regenerate normals, so callers that move vertices supply matching normals. `revision` changes with every change to vertex or index data from any source, which is how morphed meshes and occlusion signatures notice it, and unchanged buffer sizes keep their GPU buffers. It calls Rust bounds and normal-generation functions through `./typescript/wasm/index.ts`; these synchronous operations use scoped WebAssembly heap scratch that is released after results are copied into JavaScript-owned arrays. Each geometry also keeps its bounding box in a small WebAssembly allocation once a scene asks for it, so scene bounds can read it without copying; the allocation follows bounds changes, survives GPU device changes, and is freed with the last geometry reference. Geometry factories create primitives such as boxes, spheres, cylinders, curves, surfaces, torus geometry, and prism geometry, and closed primitives repeat the exact positions and normals of their first ring at the seam so that they weld without gaps. The plotting factories for cartesian and parametric curves and surfaces and for complex functions sample caller callbacks into indexed meshes: curves take round, flat-ribbon, or flat-faced prism profiles with flat end caps on open pieces, cartesian surfaces can be flattened through a height scale, and complex surfaces combine an optional height with domain coloring. When asked to color, these factories bake per-vertex RGBA colors for unlit and standard materials and keep a CPU-only `values` array aligned with vertex order for data materials. This baking is the color-map-to-mesh relationship in the diagram.

`./typescript/graphics/material.ts` implements `Material`, `UnlitMaterial`, `StandardMaterial`, `DataMaterial`, and `CustomMaterial`. Built-in materials own their managed uniform buffers, bind groups, texture references, WebGPU state, and dirty state, while standard materials expose glTF-style physically based rendering properties. Standard material layouts and imported WGSL shaders are specialized and cached by material features and mesh variant, with resource-limit validation before layout creation.

`DataMaterial` reads f32 data or external GPU buffers, uses a `ScaleTransform`, and can feed the scaling service. It owns GPU data buffers created from CPU data; `setDataBuffer()` stores caller-provided buffer handles without marking them owned. `CustomMaterial` is the renderer-side caller-WGSL escape hatch. Renderer camera/model/global state remains bind group 0, while its caller-declared material resources occupy bind group 1. Its binding layout is immutable after construction, resources can be replaced without changing render-pipeline identity, and external buffers, samplers, and texture views are borrowed rather than destroyed with the material. A custom material may also use an empty group-1 layout and bind group. Custom materials remain outside built-in instancing and skinning paths. Material changes should be checked against renderer pipeline selection, WGSL shader variants, bind group layout creation, texture upload paths, tests, and glTF import.

`./typescript/graphics/texture.ts` wraps image bytes, URLs, `ImageBitmap` sources, sampler descriptors, GPU textures, and mipmap generation. Texture upload is asynchronous, supports configurable browser decoding and safe cancellation, and exposes terminal upload errors while renderer paths use fallback resources. Shared URL and glTF sources reuse encoded image data, while differing linear and sRGB uses receive separate GPU textures and mip chains.

`./typescript/graphics/color.ts` owns `Colormap` and the color utilities. Built-in color maps, built-in palettes, and caller-built maps from stops or palettes are stored as sRGB-encoded RGBA8 lookup tables and uploaded as `rgba8unorm-srgb` 1D textures, so every shader that samples them receives linear values. CPU sampling follows the same texel addressing and filtering as the GPU sampler and returns linear colors by default. Built-in maps and palettes are created lazily as singletons, and per-device GPU resources are cached. The module also parses CSS colors, converts between sRGB, linear, and OKLab, resolves palette swatches, and computes domain colors for complex values. Colormaps wrapping caller-provided GPU texture views and samplers are GPU-only, and those views must sample to linear values.

### 1.8. Pointcloud, glyphfield, nodelink, splatfield, and latticespace data

Pointclouds, glyphfields, nodelinks, splatfields, and latticespaces are separate scene object types. They share several patterns: a transform, visibility flags, GPU buffer references, uniform buffers, bind groups, bounds, and renderer-owned draw-list state. Pointclouds, glyphfields, nodelinks, and latticespaces carry scale transform state, colormap state that is either a built-in colormap name or a `Colormap` object, and optional CPU records for picking, while splatfields carry packed Gaussian attributes, optional CPU records for picking, and private renderer-side GPU sort state for transparent rendering.

`./typescript/world/pointcloud.ts` handles point records. It reads packed point attributes from typed arrays, borrowed external `WasmMemoryView<Float32Array>` sources, or an external GPU buffer, writes point and uniform GPU buffers, and computes bounds through Rust bounds helpers when CPU data is available or external WebAssembly data is explicitly refreshed with bounds recomputation. Pointcloud WebAssembly sources are borrowed, refresh is explicit, and upload copies the active packed f32 vec4 ranges into pointcloud-owned GPU buffers without freeing or owning the external WebAssembly memory. It owns GPU buffers it creates from CPU data or external WebAssembly sources and destroys caller-supplied external point and color buffers only when `ownBuffers: true` or setter-level `ownBuffer: true` is used. Its `destroy()` method always destroys the stored uniform buffer.

`./typescript/world/glyphfield.ts` handles instanced glyph geometry. It can read CPU arrays, internal WebAssembly structure-of-arrays pointers, borrowed external `WasmMemoryView<Float32Array>` sources, or external GPU buffers. It writes instance buffers and uniform buffers. Glyphfield external WebAssembly sources are borrowed, refresh is explicit, and upload copies active packed f32 vec4 channel ranges into glyphfield-owned GPU buffers without freeing or owning the external WebAssembly memory. It owns GPU buffers it creates from CPU arrays, internal WebAssembly pointers, or external WebAssembly sources and borrows caller-supplied external instance buffers by default, destroying them only when `ownBuffers: true` or setter-level `ownBuffers: true` is used. Glyph geometry is a `Geometry` reference used by the renderer; `GlyphField.destroy()` currently destroys the stored uniform buffer plus only the instance buffers it owns, and it disposes its transform. It does not release the geometry reference. Glyphfield bounds use Rust bounds helpers when CPU arrays, internal WebAssembly pointers, or explicitly refreshed external WebAssembly position/scale data are available.

`./typescript/world/nodelink.ts` handles node positions, node scalar or color data, node radii, edges, node geometry modes, edge geometry modes, separate node and edge scale transforms, separate colormaps, uniform data, and picking records. It can read CPU arrays, borrowed external `WasmMemoryView` sources, or external GPU buffers per channel. Nodelink external WebAssembly sources are borrowed, refresh is explicit, and upload copies active node and edge ranges into nodelink-owned GPU buffers without freeing or owning the external WebAssembly memory. It computes bounds from retained CPU node positions in TypeScript. Its update methods can queue or write GPU-buffer changes for node positions, edges, scalars, radii, and colors. It owns GPU buffers it creates from CPU data or external WebAssembly sources and borrows caller-supplied external node and edge buffers by default, destroying them only when `ownBuffers: true` or setter-level `ownBuffer: true` is used. Its `destroy()` method always destroys the stored uniform buffer. The renderer has nodelink draw and pick paths, and overlay legends can read nodelink scale and colormap state.

`./typescript/world/splatfield.ts` handles precomputed Gaussian splat records. It reads friendly CPU arrays, borrowed external `WasmMemoryView<Float32Array>` sources, or caller-supplied packed GPU buffers for center-plus-opacity, rotation, scale, and either direct color data or spherical harmonic color coefficients. Splatfield external WebAssembly sources are borrowed, refresh is explicit, and upload copies active packed ranges into splatfield-owned GPU buffers without freeing or owning the external WebAssembly memory. Splatfield keeps CPU arrays, external WebAssembly memory upload, and external GPU buffers as distinct source families. Spherical harmonic coefficients up to degree 3 can come from `sh0`, `sh1`, `sh2`, and `sh3` CPU arrays, an external `shBuffer`, or an external `wasmSphericalHarmonics` source. CPU direct colors in sRGB space are decoded to linear during packing. External direct colors in sRGB space and spherical harmonic colors in sRGB space are decoded in the shader. In spherical harmonic mode, the splatfield render shader evaluates RGB from the local-frame view direction; it does not rotate coefficients with Wigner-D matrices. Bounds can come from explicit descriptors or from conservative CPU-side center-plus-scale expansion. Caller-supplied GPU buffers are read as borrowed, so callers announce rewrites of them through `SplatField.markDataDirty()`, and `splatCount` can be reassigned within the borrowed buffers' capacity; both reject CPU-array and WebAssembly-source fields, which change through their own setters and `refreshFromWasm()`. `SplatField.destroy()` destroys internally created buffers and optionally destroys caller-supplied external buffers when `ownBuffers: true`. The renderer treats splatfields as transparent-only objects, GPU-sorts each field by camera depth for rendering and reuses that order until the camera, transform, count, or announced data change, includes them in nearest-footprint picking without consuming the sorted index buffer, but excludes them from occlusion culling.

`./typescript/world/latticespace.ts` handles regular 2D and 3D cell lattices. Public dimensions are spatial `[x, y]` or `[x, y, z]`, while flat data is C-compatible X-fastest storage: `x + width * y` in 2D and `x + width * (y + height * z)` in 3D. Dimensions and component count are immutable structural properties. Scalar, vector, RGBA, and solid-color visualization share scale, colormap, clipping, mask, filtering, ownership, WebAssembly refresh, and CPU-retention behavior with the other scientific primitives. Bounds are analytic from origin, spacing, cell scale, index range, and transform. The renderer draws one procedural quad for 2D lattices, which apply mask, `valueRange`, and non-finite filtering per fragment, and procedural cube instances for 3D lattices, whose render, picking, and occlusion vertex stages apply the same visibility rule plus internal-face culling and collapse hidden primitives outside the clip volume. Transparent 3D lattices use a latticespace-private GPU radix sorter over implicit cell centers whose reuse follows only the geometry the sort keys read; it reuses the raw scan and radix sort WGSL sources but does not use or extend the public compute kernel API. Opaque 3D lattices draw GPU-generated identity indices, while 2D lattices bind a renderer-owned placeholder instead of a cell-sized index buffer. Picking returns exact linear and spatial cell indices, and opaque latticespaces participate in occlusion capture and filtering. This surface renderer does not implement raymarched participating-media volume rendering, bricking, or out-of-core streaming.

Before changing one of these object types, inspect the matching WGSL under `./wgsl/world/`, the renderer drawlist and object helper code under `./typescript/core/renderer.ts`, `./typescript/core/drawlists.ts`, `./typescript/core/objects.ts`, `./typescript/core/picking.ts`, and `./typescript/core/occlusion.ts` when applicable, picking types in `./typescript/world/picking.ts` when the object participates in picking, scale source descriptors in `./typescript/scaling/` when the object participates in scaling, and tests such as `./tests/nodelink.test.js` or `./tests/splatfield.test.js`.

### 1.9. Lights, cameras, and controls

Lights are implemented in `./typescript/world/light.ts`. Ambient, directional, point, and spot lights share a base class. Scene lighting data reads light colors, intensities, positions, directions, ranges, and cone angles. glTF import can bind light transforms so imported lights follow imported node transforms.

Cameras are implemented in `./typescript/world/camera.ts`. The base `Camera` owns a transform and cached view and projection matrices, with camera orientation derived from hierarchy rotations while ignoring scale. `PerspectiveCamera` and `OrthographicCamera` expose their projection parameters; perspective cameras support automatic or fixed aspect ratios and finite or infinite far planes. glTF import preserves authored fixed aspect ratios and omitted infinite perspective far planes.

Controls are implemented in `./typescript/world/controls.ts`. `NavigationControls` handles orbit, trackball, and fly modes, pointer, keyboard, and wheel input, damping, target state for target-centric modes, fitting to bounds, pointer lock, configurable fly yaw, and event listener cleanup. `OrbitControls`, `TrackballControls`, and `FlyControls` are mode-specific subclasses and runtime factories. Controls mutate camera transforms and emit events used by overlays.

Lights, cameras, and controls changes should be checked against renderer uniform packing, scene bounds fitting, overlay projection, glTF camera and light import, and tests that inspect matrix or lighting output.

### 1.10. Rendering pipeline

The public renderer class is implemented in `./typescript/core/renderer.ts`. It stores the WebGPU device, queue, canvas context, and swapchain format. It owns renderer-created bind group layouts, fallback resources, pipeline caches, shader caches, a growable packed model-uniform buffer, instance buffers, WebAssembly scratch memory, pick resources, optional shadow resources, optional occlusion hierarchy resources, and optional SMAA resources. The helper files under `./typescript/core/` split the implementation mechanically by responsibility: `./typescript/core/scratch.ts`, `./typescript/core/resources.ts`, `./typescript/core/timing.ts`, `./typescript/core/postprocessing.ts`, `./typescript/core/transmission.ts`, `./typescript/core/shadows.ts`, `./typescript/core/drawlists.ts`, `./typescript/core/pipelines.ts`, `./typescript/core/materials.ts`, `./typescript/core/objects.ts`, `./typescript/core/picking.ts`, and `./typescript/core/occlusion.ts`.

`Renderer.create()` requests a WebGPU adapter and device. It currently supports descriptor fields for antialiasing, power preference, canvas format, frustum culling, frustum culling stats, occlusion culling, occlusion culling stats, and all requestable WebGPU device limits.

`Renderer.render(scene, camera)` currently performs these steps:

- resize the canvas and recreate size-dependent resources when needed;
- reset pick-uniform and instance-buffer offsets and the renderer's scratch memory;
- allocate camera, lighting, and frustum plane staging memory from scratch;
- update camera matrices and scene transforms;
- resolve explicitly enabled directional shadow views, lazily create compatible shadow resources, and prepare shadow metadata and independent caster lists;
- write camera and lighting uniforms and extract the frustum planes that every object family shares;
- build unfiltered draw lists for meshes, pointclouds, glyphfields, nodelinks, splatfields, and latticespaces;
- collect distinct non-instanced model records, pack their model and normal matrices in one Rust call, and upload one aligned dynamic-uniform range;
- aggregate render-only frustum culling stats when enabled;
- optionally reuse a valid previous-frame occlusion hierarchy to conservatively filter opaque meshes, pointclouds, glyphfields, nodelinks, and latticespaces;
- GPU-sort dirty visible splats and transparent 3D lattice cells inside their respective renderer-private sort paths before transparent draw encoding, reusing stable sorted indices and persistent specialized bind groups when inputs are unchanged;
- encode required shadow depth layers before the main lighting pass;
- encode render passes for opaque objects, transmission copies and passes when needed, transparent objects, and optional SMAA;
- encode timestamp query resolve and readback when GPU timing is available;
- submit the command buffer, and only then record its shadow layers and GPU sorts as complete;
- optionally capture a low-resolution opaque depth hierarchy for a later frame and schedule its readback without blocking the current frame.

`Renderer.warmup(scene, camera)` compiles the pipelines that a scene needs asynchronously and then prepares its GPU resources, without rendering a frame or acquiring a swapchain texture. It covers every visible object, including those outside the camera's view, together with shadow, SMAA, occlusion, and GPU-sort pipelines, and `picking: true` adds the picking pipelines. `Renderer.render()` stays synchronous and creates any missing pipeline on demand, so warmup affects when shaders compile but never what is drawn.

The renderer reads scene objects, transform world matrices, material state, texture views, geometry buffers, pointcloud buffers, glyphfield buffers, nodelink buffers, splatfield buffers, latticespace data and mask buffers, camera matrices, light data, and WebAssembly culling results. It mutates GPU buffers, bind groups, pipeline caches, draw-list pools, pick textures, timing query buffers, private splatfield and latticespace sort buffers, internal counters, and the bounded ring of occlusion readback slots. Splatfield bind groups include a spherical harmonic storage-buffer binding; non-SH splatfields use a renderer-owned dummy buffer for that binding. Picking helpers are in `./typescript/core/picking.ts` while render-only previous-frame occlusion helpers are in `./typescript/core/occlusion.ts`. Note that picking and warmup do not apply render-only previous-frame occlusion filtering.

`RendererScratch` in `./typescript/core/scratch.ts` holds everything that the renderer writes to WebAssembly memory for a single render, pick, or warmup preparation: uniform staging, culling inputs and results, packed model matrices, joint matrices, and sort matrices. It is private to its `Renderer` and bump-allocates from a list of `WasmHeapArena` chunks, so it grows with the scene, never moves an earlier allocation, reuses its chunks on every later frame, and is released by `Renderer.destroy()`. The previous-frame occlusion hierarchy outlives a frame and is therefore allocated separately.

Every object family is culled through the same sphere batch in `./typescript/core/drawlists.ts`, which allocates its inputs and outputs together before creating any view. Meshes and occlusion candidates fill the batch themselves because their bounds need extra work, while the other families share one function that also keeps objects without a positive bounding radius visible. Skinned meshes are tested against the frustum by their posed joints in Rust, and directional shadow fitting measures them through the same Rust projection. Instance runs, model uniforms, and shadow casters share one matrix-packing path in `./typescript/core/resources.ts`.

The mesh draw lists start from an order that the renderer remembers per scene, sorted by material and vertex source, while `Scene.revision` stays the same. The order only makes the final draw-list sorts and state lookups cheaper: visibility, materials, and pipelines are read again in every frame, and the final sorts always run.

A frame that throws before submission leaves its sorts and manual shadow updates pending, so the next frame repeats them.

Opaque mesh submission reuses packed instance runs while their exact membership, geometry identities, buffer generation, and world matrices remain unchanged. Transparent submission draws all six object-family lists in one global total order through a fixed-head merge rather than a combined list.

Changing render behavior usually means checking `./typescript/core/renderer.ts`, the relevant helper module(s) under `./typescript/core/`, the graphics classes in `./typescript/graphics/`, object classes in `./typescript/world/`, WGSL shader variants in `./wgsl/`, and renderer-focused tests in `./tests/`.

### 1.11. Browser runtime resources

Browser runtime resources are WebGPU objects created and mutated by renderer and compute paths. The renderer creates the adapter, device, queue, canvas context, render targets, depth targets, texture views, samplers, bind group layouts, bind groups, render pipelines, and render pass descriptors. The compute subsystem stores device and queue references from the runtime and creates storage buffers, uniform buffers, compute pipelines, bind groups, scratch buffers, and readback staging buffers.

Model and normal matrices occupy 128-byte records in one growable uniform buffer. Record offsets use `minUniformBufferOffsetAlignment`, one bind group spans the buffer, and draw calls select records with dynamic offsets. Picking retains its independent uniform-buffer pool because its identifier payload has a different lifecycle. Static opaque instance runs reuse their prior packed buffer range until a conservative run-cache check detects a change.

Active shadows add one renderer-owned `depth32float` texture array, per-layer render views, one comparison sampler, metadata/view/model uniform buffers, bind groups, and cached caster pipelines. Reconfiguration destroys and replaces incompatible shadow textures and buffers; disabling the final active scene shadow releases the lazy resources on the next prepare.

Geometry, materials, textures, pointclouds, glyphfields, nodelinks, splatfields, latticespaces, skin instances, and compute objects store WebGPU handles. Render and compute command encoding read those handles. Destruction paths exist for renderer resources, textures, geometry and material buffers, pointclouds, glyphfields, nodelinks, splatfields, latticespaces, private splatfield and latticespace sort scratch buffers, skin instances, compute buffers, readback rings, the compute scratch allocator, and GPUndarray-owned buffers. Compute pipeline wrappers do not expose a `destroy()` method because WebGPU pipeline objects are not explicitly destroyed.

Changing browser resource layout requires checking usage flags, bind group layout entries, pipeline layout creation, shader bindings, fallback resources, resize paths, and destruction paths. A resource layout change usually spans TypeScript, WGSL, and at least one test or example.

### 1.12. Picking, overlays, and annotations

Picking types and selection helpers are implemented in `./typescript/world/picking.ts`. The renderer keeps the public pick wrappers in `./typescript/core/renderer.ts`, while `./typescript/core/picking.ts` implements the actual pick passes. Pick rendering writes object and element identifiers into GPU textures, then reads back the requested pixel or region.

The runtime exposes `pick()`, `pickRect()`, and `pickLasso()` from `./typescript/core/engine.ts`. These methods call the renderer and then add object-specific attributes for pointclouds, glyphfields, nodelinks, splatfields, and latticespaces when CPU records are available. Retained splatfield CPU records can include direct color data or spherical harmonic degree and coefficient data. Picking is nearest-footprint/depth picking and does not evaluate spherical harmonic visual contribution. Pick preparation uses the renderer's base scene-preparation path only, so it does not apply render-only occlusion filtering and does not consume previous-frame occlusion results.

The overlay framework lives under `./typescript/overlay/`. `./typescript/overlay/system.ts` creates a DOM overlay root next to the canvas, registers discoverable layers by ID, and gives each registration a system-owned wrapper so all present and future layer output can be hidden without detaching it or rewriting child display styles. The update context still exposes the real system root. Removal remains the resource-lifecycle boundary. The system observes resize and scroll changes, listens to controls when attached, and collects dirty reasons for camera, viewport, layout, scale, colormap, or interaction changes.

Built-in axis triad, grid, and legend layers retain their optional system relationship and self-invalidate after typed runtime mutations. They are DOM/canvas overlays with fixed or pooled node bounds. Legend layers resolve the same `Colormap` the bound object or material renders with and sample it on the CPU in sRGB, so legend gradients match rendered colormap colors.

Annotations live under `./typescript/overlay/annotation/`. The annotation toolkit owns an `AnnotationStore`; `Scene` does not own annotation records. The store owns marker, distance, and angle records. The toolkit reads picking results, creates marker objects in the scene through the marker renderer, and creates labels through the label layer.

Overlay and annotation changes cross both DOM and WebGPU paths. Inspect layer types, projection helpers, picking behavior, annotation store revisions, marker scene objects, and examples that attach overlays to controls.

### 1.13. Compute and ndarray systems

The compute subsystem is implemented under `./typescript/compute/`. `./typescript/compute/index.ts` stores the WebGPU device and queue references used for compute work. It creates storage buffers, uniform buffers, compute pipelines, readback rings, one scratch allocator and one GPU ndarray engine shared by the kernels and the per-instance `compute.ndarray` namespace, and an optional RGBA8 blitter.

`Compute.wrapStorageBuffer()` wraps a caller-supplied `GPUBuffer` without allocating or copying GPU storage. External buffers are borrowed by default; `ownBuffer: true` transfers destruction responsibility to the wrapper. `StorageBuffer.buffer` remains the raw handle, while `offsetBytes` and `byteLength` describe its logical range and `usage` preserves the underlying usage flags. Wrapping validates safe integer bounds, storage usage, and the device's storage-offset alignment. Same-device provenance and the lifetime of externally destroyed resources remain caller preconditions; wrappers do not track aliases or reference-count external buffers. Wrapper destruction is idempotent, invalidates later buffer operations, and destroys the raw resource only when owned.

Storage writes, direct reads, shared `ReadbackRing` copies, compute bindings, blits, and scaling preserve the logical range. Explicit binding offsets are relative to the wrapper, and readback and write operations require the existing `COPY_SRC` and `COPY_DST` flags respectively. Incompatible ranges or usage flags fail without fallback allocation or copies. Aligned transfers and bindings must fit inside an external view; internal allocations retain their existing padding for odd-byte and empty storage. Blit and scaling caches distinguish wrappers over different ranges of one raw buffer. WebGPU still validates device provenance and resource usage conflicts, including simultaneous read-only and writable storage uses of one raw buffer.

The main compute files are:

- `./typescript/compute/buffer.ts`: storage and uniform GPU buffer wrappers, writes, reads, and typed reads.
- `./typescript/compute/pipeline.ts`: compute pipeline descriptors, pipeline creation, bind group creation, and the pipeline cache and warmup recorder behind the built-in kernels and GPU ndarray operations.
- `./typescript/compute/dispatch.ts`: command encoding and dispatch validation.
- `./typescript/compute/workgroups.ts`: workgroup size, count, and folding helpers.
- `./typescript/compute/kernels.ts`: built-in GPU-only `GPUndarray` elementwise, scalar, dot, matrix product, reduce, arg-reduce, scan, histogram, compact, radix sort, scaling, and LU factor/solve kernels.
- `./typescript/compute/readback.ts`: reusable asynchronous GPU readback slots whose reads copy their source at call time.
- `./typescript/compute/scratch.ts`: the shared scratch allocator for kernel and ndarray parameter regions and pooled temporaries.
- `./typescript/compute/ndarray.ts`: CPU and GPU ndarray layout, dtype, stride, offset, and view logic, the `compute.ndarray` namespace, transfers, and the WebAssembly and WebGPU transformation and reduction engines, over `./wgsl/compute/ndarray.wgsl`, its reductions fragment `./wgsl/compute/ndarray-reduce.wgsl`, and its affine fragment `./wgsl/compute/ndarray-affine.wgsl`.
- `./typescript/compute/blit.ts`: RGBA8 storage-buffer-to-canvas blitting.

`Compute.createPipeline()` compiles asynchronously, so other GPU work can continue meanwhile, and rejects with an error that carries the pipeline's label and the browser's validation message. `Compute.createPipelineSync()` and the `ComputePipeline` constructor return immediately and report errors through WebGPU error scopes. The built-in kernels and GPU ndarray operations get their pipelines from one cache owned by the shared GPU ndarray engine, which compiles a missing pipeline synchronously on demand.

`Compute.warmup()` fills that cache asynchronously, so the first use of a kernel or GPU ndarray operation does not stall the GPU queue. It takes `true`, which covers every kernel in every dtype that it supports and the ndarray operations with default options for `f32`, `u32`, and `c64`, or a synchronous callback that makes sample calls on small arrays. Either way, the calls run against a separate recording context with its own scratch allocator, engine, kernels, and namespace, which requests pipelines but encodes, submits, and computes nothing. A recorded call requests every pipeline that the same operation, dtypes, and options could need for other sizes, layouts, or `out` aliasing, such as staging gathers, reduction plans, resize passes, and kernel size variants, so repeating it later compiles nothing. GPU arrays created through the recording context are destroyed when the callback returns, while arrays that the caller created elsewhere are neither written nor destroyed. Overlapping warmups share pending compiles, and a failed warmup keeps every pipeline that compiled, so repeating it retries only the failures. Applications that use autoscaling can warm the kernels that `ScaleService` calls, which are `scaleExtract`, `compact`, `min`, `max`, and `scaleHistogram`, while the RGBA8 blitter is not covered because its render pipeline depends on the canvas format.

The compute subsystem reads WGSL from `./wgsl/compute/`, shared explicit WebGPU layouts and resources from `./typescript/wgsl/`, WebGPU buffer descriptors, ndarray descriptors, and caller-provided typed arrays. `ComputePipeline` remains responsible for arbitrary-WGSL pipeline creation, automatic or explicit layouts, bind-group creation, and dispatch integration, as the WebGPU interop subsystem does not execute or schedule compute work. It mutates GPU buffers, command encoders, readback staging buffers, scratch allocator buffers, and WebAssembly-backed CPU ndarray memory. `CPUndarray` owns its backing bytes plus shape and stride allocations; scalar indexing is checked locally in TypeScript, and `destroy()` releases the owned WebAssembly allocations idempotently and makes later memory access throw. `GPUndarray` destroys only buffers it owns and continues to borrow buffers supplied through `wrap()`, while every destroyed array, owned or borrowed, rejects later bindings and ndarray operations.

`compute.ndarray` is an `NdarrayNamespace` constructed by each `Compute` with its device, queue, and readback ring, and it is the single entry point for creating, transferring, viewing, and transforming ndarrays. `x instanceof compute.ndarray` tests for any ndarray, `Compute.destroy()` destroys the namespace before the readback ring, kernels, and shared GPU ndarray engine and destroys the shared scratch allocator last, while the RGBA8 blitter's parameter buffers and the ndarray engine's empty binding buffer are dropped rather than destroyed because a caller's pending encoder may still reference them; later namespace calls throw. `empty()`, `zeros()`, and `fromArray()` create CPU arrays by default or GPU arrays with `residency: "gpu"`, and GPU arrays created by the namespace default to `copySrc: true` and `copyDst: true`. `wrap()` borrows a `StorageBuffer` from the namespace's device. `toGPU()` and `toCPU()` preserve shape, strides, and layout offset exactly and copy only the array's own byte extent; `toCPU()` requires `COPY_SRC`, reads through the shared readback ring, and falls back to direct storage-buffer readback after that ring is destroyed, and both paths submit their staging copy before `toCPU()` first awaits, so the result captures the source at call time. Every `ReadbackRing` read, from `read()`, `readAs()`, and the typed and scalar helpers to `readIntoWasmMemory()` and `snapshot()`, encodes and submits its staging copy when it is called and resolves its destination, such as WebAssembly memory, only after the map, so later writes to the source cannot reach the result, and GPU work recorded into a caller's own encoder must be submitted before the read is called. Each read takes an idle slot found by scanning from the ring's cursor, preferring one whose capacity already fits and otherwise growing the first idle one, and uses a transient staging buffer only when every slot is busy, so concurrent reads never queue behind each other. The static constructors on `CPUndarray` and `GPUndarray` remain the low-level layer used by Python interop and by CPU-only code that initializes WebAssembly without a GPU device, and `./typescript/compute/ndarray.ts` exports its pure layout helpers (shape and stride validation, byte extents, row- and column-major contiguity, NumPy-compatible stride orders, and layout classification) to the Python interop at module level rather than through the public API, so both share one implementation.

Metadata-only views (`slice()` with NumPy basic-indexing semantics, `transpose()`, `swapAxes()`, `moveAxis()`, `flip()`, `reshape()` with NumPy's no-copy algorithm, `squeeze()`, `expandDims()`, and NumPy-rule `broadcastTo()`) are synchronous, keep the input's residency, and borrow the root owning array's storage. `slice()` takes either a per-axis array of `null` for a full axis, integers, `[start, stop, step]` ranges, `"..."`, and `"newaxis"`, or a NumPy basic-indexing string such as `"10:74, :, ::2"`, which is parsed into that array form so that both forms share one resolver and its errors. Array `null` means a full axis for compatibility with the original array form, while `None` in a string means a new axis as in NumPy; because Python's `None` reaches JavaScript as `undefined`, the array form rejects `undefined` with a hint toward the string form. New axes take the same nonzero strides as `expandDims()` rather than NumPy's zero strides. A view's `base` is the root owning array rather than an intermediate view, destroying a view releases only what the view allocated, and destroying the root invalidates every view; CPU views check the root's destruction state and allocate their WebAssembly shape and stride arrays only on first access, while GPU views also fail through `StorageBuffer` destruction tracking. Each view is rebased onto the byte extent of its own elements, as CPU views advance their base pointer to the extent start and GPU views advance `baseOffsetBytes` to the 4-byte-aligned extent start and keep the remainder in `offsetBytes`, so transfers stay proportional to the view. `isContiguousC` follows NumPy's relaxed `C_CONTIGUOUS` rule, ignoring the strides of size-1 dimensions and the layout offset, and `CPUndarray.data()` therefore works for contiguous views. `CPUndarray.set()` writes through views to the base storage. `real()`, `imag()`, and `viewAsReal()` view a complex array as its `f32` or `f64` components, and `viewAsComplex()` follows PyTorch's `view_as_complex` layout rules, so views may change dtype, and each is placed with its own element size.

Materialized operations (`contiguous()`, `cast()`, `pad()`, `normalize()`, `resize()`, and `resample()`) always return new owned C-contiguous arrays in the input's residency, while `copyInto()` writes a broadcastable source into a caller-supplied destination of the same residency and GPU operations accept a caller-supplied C-contiguous `out`. CPU operations run in Rust through the `ndarrayf` WebAssembly wrappers with per-call heap descriptors, and GPU operations run as storage-buffer WGSL dispatches; nothing transfers implicitly. Every operation coalesces dimensions that are contiguous in every participating layout, up to a per-backend dimension limit enforced in `./typescript/compute/ndarray.ts`. `copyInto()` rejects destinations that may address the same memory more than once and copies through a temporary when source and destination memory may overlap, so it keeps value semantics. GPU invocations write whole 32-bit words, so GPU destinations with 8-bit or 16-bit dtypes must be C-contiguous.

`cast()` follows Rust `as` semantics on both backends, with `overflow` and `rounding` options; casts into `c64` and `c128` write a `+0` imaginary part, and casts from complex to real dtypes are rejected with a hint to cast a `real()` or `imag()` view instead. These conversions deliberately differ from the typed-array assignment used by `fromArray()`. Integer outputs of `normalize()`, `resize()`, and `resample()` round half to even and saturate, while floating-point outputs are not clamped. Layout operations and casts are bit-exact and identical on the CPU and GPU, while arithmetic computes in `f64` on the CPU and `f32` on the GPU, so the GPU moves and converts `f64` and `c128` data with integer bit routines and rejects other `f64` and `c128` arithmetic. The per-dtype rules are defined in `./typescript/compute/ndarray.ts` and checked in `./tests/ndarray.test.js`.

`resize()` interpolates along any set of axes with nearest-exact, linear, or Keys cubic interpolation, half-pixel or corner alignment, optional antialiasing, and per-axis `pad()`-style or renormalizing boundaries, while `resample()` takes the same methods but reads output index `d` of each axis at `d × scale + offset`, with integer coordinates at sample centers as in `LatticeSpace`. For physical grids with sample centers at `origin + index × spacing`, `scale = outSpacing / inSpacing` and `offset = (outOrigin − inOrigin) / inSpacing` per axis, where `LatticeSpace` orders `origin` and `spacing` as `[x, y, z]` while its data is the ndarray axes `[z, y, x]`. Both build per-axis tap tables once per call in TypeScript that the Rust and WGSL loops consume, interpolate complex arrays componentwise with real weights, and sum the taps in a fixed order that does not depend on how the caller lists the axes. A pass planner in `./typescript/compute/ndarray.ts` groups the axes into separable passes whose intermediates fit the device's binding limits and, as a soft preference, `ComputeDescriptor.ndarray.maxCPUIntermediateBytes`; a GPU call uses at most two scratch temporaries and a CPU call keeps at most two intermediates alive. The grouping never changes CPU results, which equal successive single-axis resizes bitwise, and GPU intermediates use the GPU's `f32` or `c64` accumulator format. Nearest resizing and resampling are bit-identical gathers on both backends, while linear and cubic interpolation computes in `f64` on the CPU and `f32` on the GPU, and `./tests/ndarray.test.js` compares the two within `f32` tolerance.

`sum()`, `prod()`, `mean()`, `var()`, `std()`, `min()`, `max()`, `argmin()`, and `argmax()` reduce any strided view over any set of axes, optionally with `keepDims`, and return new owned C-contiguous arrays in the input's residency or a GPU `out`, while the fused `minMax()`, `varMean()`, and `stdMean()` equal the separate operations bitwise. Their output dtypes and their `overflow` and `nan` options follow per-operation rules in `./typescript/compute/ndarray.ts`. Integer sums accumulate exactly in 64 bits and convert once, `min()` and `max()` follow IEEE 754-2019 `minimum` and `maximum` through integer total-order keys, so their results do not depend on the reduction tree, `var()` and `std()` take two passes for accuracy on offset data, and every NaN a reduction writes is the canonical quiet NaN. CPU reductions accumulate floats in `f64` in one canonical order whatever the layout, so `op(view)` is bitwise equal to `op(contiguous(view))`. GPU reductions accumulate floats in compensated float-float `f32` states and integers in 64-bit states, use no atomics or subgroups, and run in output batches that fit the device's binding limits, so their results are bitwise identical across runs, batchings, and self-submitted and encoder-recorded calls, though not across layouts or devices. Ordering reductions, integer reductions, and empty results are bit-identical on the CPU and GPU, float results agree within the bounds stated and checked in `./tests/ndarray.test.js`, and GPU arithmetic reductions reject `f64` and `c128` except for an integer `sum()` written as `f64`. Because WGSL lets implementations assume that NaN and infinities are absent and cannot mark arithmetic as exact, the reduction and affine shaders detect special values with bit tests, and the reduction shaders shield their float-float steps from compiler rewriting. `./wgsl/compute/ndarray-reduce.wgsl` and `./wgsl/compute/ndarray-affine.wgsl` are fragments appended to `./wgsl/compute/ndarray.wgsl`, whose `gather` and `resize` pipelines compile without them.

`normalize()` maps every element through `x × scale + offset` or `(x − mean) / std`, with parameters that are numbers, per-axis number arrays, or ndarrays of the input's residency that broadcast by NumPy rules and are read in place, or through the statistics of `method: "minmax"` or `method: "zscore"` over chosen axes with scikit-learn's rule for zero spreads, so the `keepDims` statistics of one array apply directly to another, as in `normalize(test, stdMean(train, { axes: 0, keepDims: true }))`. Statistics and outputs stay in the input's residency, and the GPU path never maps or reads back a buffer: it uses the shared engine's reductions, never the public methods, and records the reductions, any parameter staging or casts, and the affine map into one command list with one submission, none with a caller's `encoder`, and one scratch reset. The CPU computes in `f64` through `ndarrayf.affine`, which reads parameter arrays in place, so its results depend only on the logical values. The GPU computes `f32` statistics and runs the `affine` entry point of `./wgsl/compute/ndarray-affine.wgsl`, the only entry point with five bindings (`src`, `dst`, `params`, `p0`, and `p1`), so every other entry point keeps its three-binding layout; its results are bitwise reproducible and agree with the CPU within the bounds stated and checked in `./tests/ndarray.test.js`.

Each `Compute` owns one `ScratchAllocator` that its kernels and `compute.ndarray` share. Kernel and GPU ndarray parameters are written with `queue.writeBuffer` into regions of parameter blocks, and a region is rewritten only after every command buffer that reads it has been submitted: self-submitted calls share one block chain that rewinds after their own submit, while each caller-supplied encoder gets its own chain that is never reused and is released with the encoder by the garbage collector. Temporaries such as reduction partials, scan block sums, radix ranks and digit counts, compaction prefixes, same-buffer staging arrays, resize pass intermediates, and kernel operand staging and write-back arrays come from size-class pools, are fully written and read within one call, and are reused by later calls in either mode because queue order serializes their use. A temporary that a caller's encoder used is never destroyed, only dropped, while idle temporaries and self-submitted parameter blocks are destroyed least recently used first whenever their total exceeds `ComputeDescriptor.scratch.maxRetainedBytes`, which governs only idle GPU scratch memory. Every public kernel and GPU ndarray call that uses the allocator resets it exactly once at its outer boundary, including when it throws. Each call records its commands, including the clears and identity writes of empty results, in order, so they land after commands already recorded in a caller's encoder. The RGBA8 blitter writes each distinct parameter set into its own immutable uniform buffer, so it never rewrites parameters that a recorded blit may still read. GPU ndarray operations use one cached pipeline per entry point and override set, bind every array as raw 32-bit words, and fail with errors naming the device limits when a binding or output exceeds them.

WasmGPU ndarrays support ten dtypes: the integer dtypes `i8`, `u8`, `i16`, `u16`, `i32`, and `u32`, the floating-point dtypes `f32` and `f64`, and the complex dtypes `c64` and `c128`, whose elements store interleaved little-endian `[re, im]` `f32` or `f64` components. `DTypeInfo` reports each dtype's kind, component typed-array constructor, component count and dtype, whole-element byte size, and WGSL element type (`vec2<f32>` for `c64`), so `CPUndarray.data()` and `fromArray()` use interleaved component arrays, and `get()` and `set()` read and write `[re, im]` tuples for complex dtypes, where a number sets a `+0` imaginary part. WasmGPU chooses floating-point precision by execution domain rather than imposing one width globally. CPU ndarrays and WasmGPU-owned memory support `f32`, `f64`, `c64`, and `c128`, including Python interop, and external WebAssembly memory views support `f32` and `f64`. `GPUndarray<f64>` and `GPUndarray<c128>` are valid storage and transfer data, as their bytes may be uploaded to a WebGPU buffer, copied, viewed, padded, and read back without loss, and cast to `f32` or `c64` on the GPU with the same rounding as on the CPU, while `c64` is also the GPU's complex computation dtype. However, current WebGPU/WGSL has no concrete runtime `f64` scalar type, so `f64` and `c128` GPU storage does not imply native `f64` shader computation or rendering arithmetic. Where a shader-facing path requires `f32` or `c64`, explicitly converting `f64` or `c128` values through `compute.ndarray.cast()` or the existing typed-array or ndarray construction behavior is intentional.

`compute.ndarray.wrap()` and `GPUndarray.wrap()` layer dtype, shape, strides, and layout offset over an existing internal or external `StorageBuffer` without copying or taking ownership. The complete backing extent, including custom positive or negative strides, must fit within the logical storage range after adding `baseOffsetBytes`. Element addresses compose the storage offset, ndarray base offset, layout offset, and indexed strides; `bindingResource()` binding offsets must also satisfy storage alignment. Transfers preserve this metadata, and the `compute.ndarray` operations and the kernels in `./typescript/compute/kernels.ts` honor arbitrary layouts. Arrays created by `GPUndarray.empty()` own their allocated storage.

`compute.kernels` is a GPU-only primitives layer over `GPUndarray`s. Every method takes live `GPUndarray`s from its own device, returns owned arrays or the caller's `out`, rejects `CPUndarray`s with a `compute.ndarray.toGPU()` hint, and prefixes errors with `compute.kernels.<op>:`. Kernels dispatch on dtype without promotion, accepting the subset of `f32`, `u32`, and `c64` that each kernel defines in `./typescript/compute/kernels.ts` and rejecting other dtypes with a `compute.ndarray.cast()` hint. An operand binds directly when it is non-empty, C-contiguous, aligned, and within the binding limits; otherwise the shared engine gathers it into a C-contiguous scratch temporary, although `add`, `sub`, `mul`, `axpy`, `matmul`, and `scaleExtract` read supported broadcast and strided layouts in place.

Owned kernel outputs default to `copySrc: true`, `copyDst: true`, and a `compute.kernels.<op>` label, and a caller's `out` must match the dtype and shape exactly and be C-contiguous. An `out` that is unaligned or shares a raw `GPUBuffer` with an input bound read-only in the same dispatch is computed in a scratch temporary and written back with an engine gather that needs only storage usage, which also makes forms such as `axpy(x, y, a, { out: y })` work, while radix sorts and `luFactor()` with `overwrite: true` run in place. `sum`, `min`, `max`, `argmin`, and `argmax` are thin adapters over the shared engine's reductions, reading every layout in place, and `dot` sums its per-workgroup products through the same path, so the kernels share the reductions' guarantees. The shape, dtype, and empty-input conventions of each kernel are defined in `./typescript/compute/kernels.ts` and covered by `./tests/kernels.test.js`.

Contributors changing compute code should check buffer usage flags, copy alignment, dispatch dimensions, shader bindings, readback slot reuse, scratch parameter-region reuse, and tests that assert kernel results.

### 1.14. Scaling service

The scaling service is implemented in `./typescript/scaling/service.ts` with scale transform logic in `./typescript/scaling/transform.ts`. It wraps each raw `GPUBuffer` source in a borrowed `StorageBuffer`, views the source as an `f32` `[count, componentCount]` ndarray with the configured stride and offset, and uses the ndarray kernels to extract finite values, compact them, compute min and max values over the compacted finite prefix, build histograms when percentile clamping is requested, and read results back asynchronously.

The service reads scale source descriptors from data materials, pointclouds, glyphfields, nodelinks, and latticespaces. It caches in-flight and completed results using source buffer identity, revision, component selection, value mode, stride, offset, count, transform settings, and percentile settings.

Unlike `compute.ndarray.normalize()` with a statistics method, which reduces any axes of any real ndarray exactly in the input's residency, propagates or omits NaN, and never reads statistics back, the scaling service covers a whole buffer of `f32` components, keeps only finite values, approximates percentiles with histograms, and reads its results back to the CPU for the scale transform.

Scale transforms pack values for WGSL in a fixed float layout. The current modes include linear, logarithmic, and symmetric logarithmic behavior, plus range or percentile clamping, gamma, and inversion.

Changing scaling behavior requires checking `./typescript/scaling/`, data-source objects in `./typescript/graphics/material.ts` and `./typescript/world/`, WGSL scaling kernels under `./wgsl/compute/`, legend behavior under `./typescript/overlay/`, and examples that show colormap legends.

### 1.15. Rendering effects

`./typescript/effects/index.ts` and `./typescript/effects/shadows.ts` implement the small public effects facade and shadow configuration. There is deliberately no generic `Effect` interface or third-party render-pass lifecycle. `ShadowSystem` associates configuration with directional lights, does not own their lifetime, and supports PCF and hard filtering with every-frame or manual updates. Public getters return configuration copies; renderer dirty state and texture-layer assignment remain private, while `needsUpdate()` intentionally exposes manual-update status. Map sizes and view counts are bounded by the active WebGPU device limits. No shadow texture or pass exists until an enabled directional light is also active in the rendered scene.

`./typescript/core/shadows.ts` is the renderer-side implementation. The current mapping is one `DirectionalLight` to one `ShadowView`; metadata and a depth texture array preserve a future path to multiple views without implementing cascades, spot shadows, or point-light cube faces. Automatic fitting covers the camera frustum with a stabilized, texel-snapped orthographic light view whose depth range extends to off-camera casters without reducing texel density. A per-light manual volume can replace automatic fitting. The renderer stores light-index-to-layer metadata separately from the packed lighting uniform so the existing light ABI remains intact.

Shadow caster collection traverses all visible scene meshes with `castShadow === true`; it does not reuse camera-frustum or previous-frame occlusion-filtered draw lists. Compatible consecutive static casters sharing geometry use a renderer-shadow-owned instance buffer and one instanced depth draw; this buffer is isolated from main-render instance-buffer growth so encoded shadow commands cannot retain a subsequently destroyed buffer. Skin matrices are prepared once per skin per renderer frame and reused by every shadow view and the main pass. The first implementation renders opaque silhouettes and does not reproduce material alpha cutoff or semi-transparent transmission in the caster pass. Pointcloud, glyphfield, nodelink, splatfield, and latticespace objects do not cast or receive these shadows.

Standard material mesh receivers select a shadow/non-shadow pipeline variant from the per-object `Mesh.receiveShadow` flag. The renderer binds one global shadow texture-array/comparison-sampler/metadata group, and a named, assertion-guarded standard material visibility hook multiplies only each associated direct-light radiance by the comparison or PCF result. Filter-only changes do not recreate the depth array or regenerate a clean manual shadow layer. Ambient illumination and emissive output remain outside shadow attenuation. Unlit material, data material, custom material, non-mesh object families, point lights, and spot lights do not receive shadows. Because material instances may be shared, receiver state is never stored on or written into standard material.

Changing rendering effects behavior requires checking `./typescript/core/`, `./typescript/effects/`, `./typescript/graphics/`, `./wgsl/core/`, `./wgsl/effects/`, and `./wgsl/graphics/`.

### 1.16. Asset loading and glTF import

glTF loading and import are implemented under `./typescript/gltf/`. The loader reads JSON `.gltf` files, binary `.glb` files, external buffers, embedded buffers, and image resources. URI resolution is implemented in `./typescript/gltf/uri.ts`; GLB parsing is in `./typescript/gltf/glb.ts`.

Root sources are fetched or read once, classified as GLB or JSON, and passed through the shared glTF compatibility gate. URL loads retain the final response URL as `GltfDocument.resourceBaseUrl` for WHATWG external-resource resolution, while an explicit `LoadGltfOptions.resourceBaseUrl` and in-memory sources are normalized as directories. Data URLs are decoded in `./typescript/gltf/uri.ts`.

Accessor decoding is split between TypeScript and Rust. `./typescript/gltf/accessors.ts` reads accessor descriptors, buffer views, sparse data, component types, normalization rules, and typed-array output requirements. Numeric conversion, generalized compaction/deinterleaving, and sparse patching call Rust functions in `./rust/src/accessors.rs`.

`./typescript/gltf/import.ts` converts loaded asset data into scene resources. Current import code covers geometry, materials, textures, skins, animations, morph targets, node transforms, node visibility, animation pointers, scene selection, metadata, material variants, cameras, punctual lights including spot lights, texture transforms, XMP metadata, Gaussian splat primitives from `KHR_gaussian_splatting` into `SplatField`, and material extensions for clearcoat, specular, transmission, volume, diffuse transmission, dispersion, sheen, iridescence, anisotropy, index of refraction, and emissive strength. `KHR_gaussian_splatting` import keeps spherical harmonic degree 0 through degree 3 data as `SplatField` coefficients when complete degree data is present.

Import performs a pure required-extension preflight before constructing scene or runtime resources. `extensionsRequired` failures are strict except for explicitly declared approximation policies: required `KHR_materials_pbrSpecularGlossiness` assets may import through the existing diffuse/base-color and glossiness-to-roughness approximation with explicit warnings while remaining reported as `partial`. Optional deferred features may use usable core representations with explicit warnings. `metadata.extensions.support` reports the per-asset outcome using `supported`, `partial`, `deferred`, and `unsupported`; outcomes degrade monotonically as asset-specific fallback or loss is discovered, and the same assessment feeds required-extension enforcement.

The importer mutates scenes, meshes, splatfields, geometry, materials, textures, animations, skin instances, camera data, and light bindings. It reads loaded asset data, WebAssembly decoding helpers, material extension descriptors, texture resources, and transform state. Before changing glTF import, check `./tests/gltf.test.js`, examples using glTF, renderer material paths, texture upload behavior, and animation sampling.

`importGltf()` is failure-atomic. A reverse-order ownership transaction registers every transform, resource reference, scene insertion, and light binding immediately after acquisition. Geometry and material reference entries are transferred to a mesh only after the mesh assumes them; the successful `GltfImportResult` adopts the remaining ledger as its idempotent `destroy()` implementation. If any synchronous import phase throws, rollback continues through all registered disposers while preserving the original error, removes only imported objects from a caller-owned target scene, and never truncates the global transform store or destroys the target scene itself. Texture destruction invalidates pending decode/upload generations so asynchronous completion after rollback cannot recreate a GPU resource.

### 1.17. Animating, skinning, and morphing

Animation code is implemented in `./typescript/graphics/animation.ts`. `AnimationClip` stores channels and samplers. It samples translation, rotation, scale, weight, and glTF animation-pointer channels. Transform sampling calls Rust functions in `./rust/src/anim.rs`; morph weight sampling and animation-pointer setter sampling are currently handled in TypeScript.

`AnimationPlayer` advances time, handles looping and clamping, and samples a clip. It mutates target transforms, morph weights, imported node visibility, material factors, texture transforms, camera projection properties, and punctual-light properties when a clip contains those channels.

`Skin` stores joint transform indices and inverse bind matrices in WebAssembly memory. `SkinInstance` owns a GPU bone buffer and bind group, and exposes the mesh transform's live world-matrix pointer for joint-matrix evaluation. The renderer updates joint matrices through Rust before drawing skinned meshes. Shader variants under `./wgsl/graphics/` cover normal, skinned, and skinned8 paths.

Morph target runtime state is attached to meshes in `./typescript/world/mesh.ts`. When morph weights change, the mesh updates CPU-side morphed positions, normals, and RGBA colors, clamps morphed colors to `[0,1]`, updates GPU buffers, and recomputes bounds used by the renderer. glTF node skins are node-local; they are not inherited by child mesh nodes.

Animation changes should be checked against glTF import, mesh morph handling, skin buffer layout, shader variants, and renderer draw-list paths.

### 1.18. Python interop

Python interop is implemented in `./typescript/python/index.ts` and `./python/interop.py`. Every `WasmGPU` instance owns a `PythonInterop` service bound to its existing compute device, queue, readback ring, and `compute.ndarray` namespace, and the Python helper binds to one concrete `WasmGPU` instance; after that instance is destroyed, interop calls fail through its destroyed `compute.ndarray`. The TypeScript boundary accepts Pyodide proxies or resolved Pyodide-like buffers in the engine's ten supported dtypes, including NumPy `complex64` and `complex128` as `c64` and `c128`, in any layout WasmGPU can represent. It resolves each buffer by the byte extent of its elements, so arbitrary, negative, and zero strides, offsets, gapped views, and unaligned data cross as one byte range, and it validates the buffer's metadata, including Pyodide's extent-span `nbytes` and its contiguity flags, before allocating anything. Proxy buffers are acquired as bytes, so their dtype comes from the native-byte-order buffer `format` and `itemsize` rather than the typed data, while caller-supplied buffers without a `format` keep the dtype of their typed data. Ordinary JavaScript typed arrays use the existing compute APIs instead.

Imports (`toCPU()` and `toGPU()`) return new owning roots in the requested residency, with a layout chosen by NumPy's order vocabulary: `"K"` (the default) keeps the source's memory order with dense positive strides, `"C"`, `"F"`, and `"A"` follow NumPy, and `"preserve"` keeps the exact strides and offset within the source's extent. `copyInto()` updates any live, non-self-overlapping CPU or GPU destination, root or view, broadcasting its source and casting with canonical semantics when asked, while `copyOut()` exports CPU and GPU arrays into writable dense Python buffers in any axis order and sign, or copies a source's backing extent verbatim. A transfer whose source and target layouts match is one boundary copy into the result, the destination, a GPU buffer mapped at creation, or the Python buffer; any other transfer is a materialization, which the `"never"` copy policy refuses before anything is allocated or written. WasmGPU-side materializations run only through canonical `compute.ndarray` operations on staged byte extents or owned temporaries (gather-style `copyInto()` for imports and updates, `contiguous()` of transposed and flipped views for exports), except that long contiguous runs of sparse sources are copied directly. GPU exports submit any gather and their staging copy through the readback ring's snapshot path before returning, so they capture the source at call time, and they acquire the Python destination again after the map. The rules, thresholds, and limit errors are defined in `./typescript/python/index.ts` and checked in `./tests/python.test.js`.

When `PythonInterop` obtains a buffer by calling `getBuffer()`, it releases that buffer exactly once on success or failure, including the second acquisition of a GPU export's destination. A resolved `PyBufferLike` passed directly by the caller is borrowed and is never released by `PythonInterop`. Typed views of Pyodide or WebAssembly memory are created immediately before the copy that uses them, because either heap may grow and detach earlier views.

The Python helper owns only the work that needs NumPy: casts that must follow NumPy semantics and the choice of where NumPy-safe casts run (on the CPU they all run in WasmGPU), byte-order normalization and unsupported-dtype errors, compacting or reordering sources before a transfer where its measured rules make NumPy cheaper (small arrays and sufficiently sparse sources), allocating export arrays with NumPy's own `empty_like()` or, for `"preserve"`, a raw byte buffer, writing exports whose layout already matches with Pyodide's `assign_to()`, `np.copyto()` into gapped or differently typed `out=` arrays and from broadcast sources, and translating Python index expressions for `view()` into `compute.ndarray.slice()` specs. Its decision tables and constants live in `./python/interop.py`. Export `dtype=` conversions run in NumPy after the transfer and accept any NumPy dtype that the casting policy allows, `from_gpu()` submits its snapshot when it is called and returns an awaitable, and every error the helper raises, including errors the JavaScript runtime reports, is a `WasmGPUInteropError` that keeps the original message and chains the JavaScript error as its cause. Results are the real JavaScript ndarray proxies, are owning roots that never alias Python memory, and follow the canonical `destroy()` semantics; Python garbage collection never frees WasmGPU memory, and Python interop has no independent pointer, allocator, ndarray wrapper, or lifetime model.

### 1.19. WebAssembly driver

WebAssembly driver initialization is implemented in `./typescript/wasm/driver.ts` and exported through `./typescript/wasm/index.ts`. It instantiates `./wasm/wasm.wasm` directly when it can fetch it, compiling it while it streams when the response is served as `application/wasm`, and otherwise imports the generated loader `./wasm/wasm.js`, which carries the same module as base64 for environments that block binary fetches and never fetches itself, so a page downloads one copy of the module either way. `./wasm/wasm.js` exports only the memory and the raw Rust functions next to its base64, and the driver builds its typed views, scratch buffers, and array wrappers over the exports of whichever path loaded, so both paths expose the same bindings and heap layout. It then creates the frame arena and exposes grouped Rust functions for accessors, animation, bounds, culling, matrix math, mesh normals, ndarray indexing and transformations, quaternion math, transforms, and mathematics, which includes `vec3`, `vec3f`, `vec3d`, `mat4`, `mat4f`, `mat4d`, `quat`, `quatf`, and `quatd` namespaces.

`WasmSlice`, `WasmHeapArena`, `wasm`, and the `driver` namespace are part of the WebAssembly driver. `WasmSlice` records pointer, length, dtype, allocation kind, and epoch. Frame arena and heap arena slices check epochs so callers do not reuse memory after a reset or destroyed arena, and freed slices reject later view or handle creation. `WasmHeapArena` allocates a WebAssembly heap block and provides bump allocation within that block. `driver.frame` is a `WasmHeapArena` with a fixed capacity that cannot be destroyed and whose slices have the kind `"frame"`: it is the public per-frame arena, it throws when it is full, and the renderer uses its own scratch memory instead. `driver.createHeapArena()` creates independent arenas. Explicit release remains retryable if its allocator call throws; garbage-collection finalization is only a fallback for abandoned heap slices.

WebAssembly interop with external modules lives in `./typescript/wasm/interop.ts`. It wraps foreign `WebAssembly.Instance` or exports objects, resolves explicit memory and export descriptors, validates byte ranges and alignment, constructs real-dtype typed views or raw byte/DataView accessors over external linear memory, and provides small shared validation helpers for object-owned uploads from borrowed `WasmMemoryView` sources.

Rust memory allocation is implemented in `./rust/src/heap.rs` through Rust's standard allocator. Exported byte, `f32`, `f64`, and `u32` allocation/free pairs use checked layouts, as a successful allocation remains valid until its matching one-time free, after which its storage can be reused. WebAssembly memory pages do not shrink after growth. `WasmHeapArena.destroy()` releases its backing heap block, while the frame arena keeps its backing block for the lifetime of the module and reuses it through resets. WebAssembly's `wasm32`/`u32` pointer width is an addressing concern independent of whether stored numeric values use `f32` or `f64`.

Bounds and culling kernels receive pointers to world matrices, joint indices, and boxes that already live in WebAssembly memory, so their callers gather pointers instead of copying object data. A skinned bounding sphere has one shared Rust projection onto a direction, which both skinned culling and skinned shadow extents use.

The Rust driver separates portable slice and fixed-array computation from WebAssembly-only heap adapters where native testing requires it. The heap module compiles only for `wasm32`; its 32-bit pointer, memory-growth, and alignment contracts are tested against the compiled WebAssembly module rather than emulated with native pointers.

Any allocation can grow WebAssembly memory, and growth detaches every existing typed view. Code must therefore never hold a typed view across a scratch, arena, or heap allocation: it allocates everything first and then creates views, or creates them again after allocating.

Each Rust ABI entry point that borrows WebAssembly memory creates an opaque driver-call scope inside a higher-ranked callback. Slice helpers consume a copy of that capability and return references tied to its generated lifetime, so the compiler prevents those references from escaping the driver call rather than relying on an unconstrained or fabricated static lifetime. Pointer-consuming and deallocation exports are `unsafe extern "C"` functions on the Rust side, so Rust callers must acknowledge their foreign-memory preconditions at each call site; this marker does not change their WebAssembly signatures, so JavaScript callers remain responsible for the same ABI contract. Fixed-width matrix, quaternion, and vector kernels allow their output to alias or overlap an input, and their `copy` exports use memmove semantics. Variable-length accessor, animation, bounds, culling, mesh, ndarray, and transform kernels require every pointer range to be valid, initialized, naturally aligned for its element type, contained within its live allocation, and large enough for the supplied count; mutable output ranges must be mutually disjoint and must not overlap input ranges unless an export explicitly documents otherwise. The ndarray exports `ndarray_copy`, `ndarray_pad`, `ndarray_affine`, `ndarray_resize`, and `ndarray_reduce` instead borrow whole backing ranges as byte slices, take layout descriptors, tap tables, and parameters as small `u32`, `i32`, and `f64` arrays whose layouts are defined by the exports in `./rust/src/ndarray.rs` and their callers in `./typescript/compute/ndarray.ts`, validate every extent with checked arithmetic before any access, reject overlapping source and destination ranges, and report every validation failure as a nonzero status code that TypeScript converts into a descriptive error.

Data movement commonly follows these paths:

- TypeScript typed arrays are copied into WebAssembly memory for Rust processing.
- Rust writes results into WebAssembly memory views read by TypeScript.
- TypeScript writes WebAssembly-backed views or JavaScript typed arrays into GPU buffers through WebGPU queue writes.
- GPU readbacks copy GPU buffer ranges into staging buffers, map them asynchronously, and return JavaScript typed arrays.
- Textures upload through browser image and bitmap APIs before becoming WebGPU texture views.

Changing memory movement requires checking alignment, buffer usage flags, frame arena epochs, heap arena ownership, renderer scratch lifetimes, typed-array lifetimes, and GPU resource destruction.

### 1.20. Shader organization

WGSL shaders live under `./wgsl/`. They are imported as text into TypeScript and bundled by `./esbuild.config.js`, whose WGSL plugin removes comments and extra whitespace.

Shader directories currently map to architecture areas:

- `./wgsl/core/`: SMAA, mesh picking shaders, mesh occlusion capture, and occlusion hierarchy reduction.
- `./wgsl/effects/`: renderer-integrated shadow caster variants and the StandardMaterial receiver declarations and sampling function.
- `./wgsl/graphics/`: mesh material shaders, transmission shaders, data material shaders, custom material defaults, mipmap generation, and skinned or instanced variants.
- `./wgsl/world/`: pointcloud, glyphfield, nodelink, splatfield, latticespace, picking, private splatfield and latticespace sort key generation, and object-family occlusion capture shaders.
- `./wgsl/compute/`: scan, histogram, compact, radix sort, scaling, blitting, contiguous & strided vector & matrix arithmetic, LU solving & factoring, and ndarray strided gathering, casting, padding, normalization, resampling, & reduction kernels. The renderer's private splatfield and latticespace sorts import the scan and radix sort sources too, so changes to them affect both subsystems.

WGSL changes must stay in sync with bind group layouts, vertex buffer layouts, uniform packing, material descriptors, object uniform layouts, and compute pipeline resource bindings in TypeScript.

### 1.21. Per-frame work and performance-sensitive paths

Per-frame work spans TypeScript, WebAssembly, and WebGPU:

- `WasmGPU.run()` resets the frame arena and calls the frame callback.
- `Renderer.render()` updates canvas-sized resources, camera matrices, transforms, active shadow views and metadata, lighting uniforms, unfiltered draw lists, render-only culling stats, optional previous-frame occlusion filtering of opaque lists, GPU uploads, shadow and main render passes, optional post-processing, timing readback, and optional asynchronous occlusion hierarchy capture.
- Transform propagation runs in Rust using WebAssembly memory.
- Culling and bounds helpers run in Rust when enabled by renderer paths. Current Rust culling work includes frustum culling of object spheres and of skinned meshes by their posed joints, and conservative previous-frame hierarchical-Z occlusion tests over world-space spheres.
- Animation sampling mutates transforms and morph weights before rendering when the application updates players.
- Overlay updates are dirty-driven DOM work. Mutable built-in layers self-invalidate, automatic work is coalesced, and disabled registered layers are skipped without detach/recreate churn.

The code contains several performance-sensitive patterns: reusable draw-list arrays, draw item pools, packed dynamic-uniform staging, static instance-run reuse, fixed-head transparent merging, pipeline and shader caches, bind group caches, renderer-owned WebAssembly scratch memory, specialized radix-sort scratch buffers, the shared compute scratch allocator, and readback ring slots. Splatfield and latticespace sorting use renderer-private pipelines over the 4-bit-digit radix sort WGSL shared with the compute kernels (eight rank, scan, and scatter passes) and persistent per-object GPU state with cached radix and scan bind groups, and caller-supplied splat GPU buffers keep their sorted order until callers announce writes through `SplatField.markDataDirty()`. The occlusion path uses a bounded ring of hierarchy readback slots, suppresses equivalent in-flight captures, keeps the newest decoded hierarchy in persistent WebAssembly memory, and intentionally becomes a no-op when no safe previous-frame hierarchy is ready. Changes in these areas should avoid new per-object or per-frame allocations unless the allocation is bounded and measured.

### 1.22. Visible invariants

These invariants are visible in the current code:

- WebAssembly must be initialized before code calls Rust-backed functions or reads `wasm` exports.
- `initWebAssembly()` downloads one copy of the WebAssembly module per page: `./wasm/wasm.wasm` when it can be fetched and instantiated, otherwise the base64 copy in `./wasm/wasm.js`, and both paths expose the same bindings.
- WebAssembly frame arena memory is valid only until its next reset, and renderer scratch memory only until the same renderer prepares its next render, pick, or warmup.
- No typed view of WebAssembly memory is used after a later scratch, arena, or heap allocation, because growth detaches it.
- GPU sorts and shadow layers count as complete only after the command buffer that contains them is submitted.
- `WasmHeapArena` slices are invalid after the arena is reset or destroyed.
- Python imports return owning canonical roots that never alias Python memory, and Python interop never returns or retains views of its own temporaries.
- Acquired Pyodide buffers are released exactly once, directly supplied buffers remain borrowed, and Python destinations are written only when writable and only after every validation has passed.
- Python interop never holds a typed view of Pyodide or WebAssembly memory across an await or an allocation in the same heap.
- Python `"preserve"` and dense `"K"` transfers are byte-exact, and Python interop materializations equal the canonical `compute.ndarray` operations bitwise.
- Every `ReadbackRing` read, and with it every GPU-to-CPU ndarray transfer including `compute.ndarray.toCPU()` and Python GPU exports, snapshots its source at call time.
- Destroyed `CPUndarray` objects reject WebAssembly pointer and data access, and repeated destruction is harmless.
- ndarray views borrow their root array's storage, never free it, and become invalid when that root is destroyed.
- Materialized ndarray operations return owned C-contiguous arrays in the input's residency unless a GPU `out` destination is supplied, and nothing transfers between residencies implicitly.
- ndarray layout operations and casts, including complex ones, are bit-exact and identical on the CPU and GPU, and GPU ndarray operations perform no `f64` or `c128` arithmetic.
- CPU `resize()` and `resample()` results depend neither on how the planner groups the axes into passes nor on the order in which the caller lists them.
- CPU ndarray reductions depend only on the logical values, the reduced axes, and the options, so `op(view)` is bitwise equal to `op(contiguous(view))`.
- GPU ndarray reductions are bitwise identical across repeated runs, between self-submitted calls and calls recorded into a caller's encoder, and however many batches their outputs need.
- ndarray ordering reductions, integer reductions, and empty results are bit-identical on the CPU and GPU, NaN bits are identical whenever both backends produce NaN, and float reductions agree within the bounds checked in `./tests/ndarray.test.js` while GPU partial results stay within the `f32` range.
- `compute.ndarray.normalize()` never reads statistics back or transfers residency, computes its statistics through the shared engine's reductions (never the public methods) within its single scratch reset, and with a `method` on the CPU depends only on the logical values, so `normalize(view)` is bitwise equal to `normalize(contiguous(view))`.
- Only `./wgsl/compute/ndarray-affine.wgsl` declares the parameter bindings `p0` and `p1`, and only its `affine` entry point reaches them, so `gather`, `resize`, `zscore`, and the reduction entry points keep the three-binding layout.
- Every NaN an ndarray reduction writes is the canonical positive quiet NaN, in both components of a complex result.
- Integer ndarray sums are exact in 64 bits before their one conversion to the output dtype, and integer ndarray products always wrap modulo 2³².
- Compute scratch parameter regions are rewritten only after every command buffer that reads them has been submitted, so a caller's encoder keeps its own regions until the garbage collector releases it.
- Compute scratch temporaries never carry contents across calls and are never returned to callers; anything consumed by a later call is an owned buffer.
- Compute scratch buffers, the ndarray empty binding buffer, and the RGBA8 blitter's parameter buffers, all of which an unsubmitted caller encoder may reference, are never destroyed by `Compute.destroy()`, and blitter parameter buffers are never rewritten.
- The compute scratch allocator resets exactly once at the outermost boundary of every public kernel and GPU ndarray call that uses it, including when the call throws, and kernels never call public `compute.ndarray` methods internally, using only the shared engine, which never resets it.
- Kernels return owned arrays or the caller's `out`, never scratch temporaries, and never cast or transfer their inputs implicitly.
- A kernel never binds the same raw buffer read-only and writable in one dispatch, including when a caller's `out` aliases an input.
- `workgroups1D`, `workgroups2D`, and `workgroups3D` never fold, and their `Compute` methods and dispatch helpers reject counts above `maxComputeWorkgroupsPerDimension` before encoding, while `workgroupsFolded` and `dispatchFolded` fold one-, two-, and three-dimensional grids into at most three dimensions, so kernels dispatched with them rebuild their linear workgroup index from `workgroup_id` and `num_workgroups` and tolerate over-dispatched workgroups.
- Built-in compute kernels, GPU ndarray operations, and the private splatfield and latticespace sorts dispatch folded grids whose z count is 1, so their WGSL rebuilds the linear workgroup index from two terms.
- Built-in compute kernels and the private splatfield and latticespace sorts reject bindings above `maxStorageBufferBindingSize` and buffers above `maxBufferSize` with errors naming those limits before allocating or encoding.
- Disposed animation clips, skins, and skin instances reject operations that would consume their released WebAssembly allocations.
- Mesh shadow flags default to true but have no render effect until a directional light is explicitly enabled through `effects.shadows`, as `castShadow` controls independent depth-pass membership and `receiveShadow` controls only standard material receiver variants.
- Shadow visibility attenuates direct light only. Ambient and emissive terms remain visible, and configured lights are referenced rather than owned by the shadow system.
- Shadow caster visibility is independent of main-camera frustum and previous-frame occlusion results.
- Rust heap allocations remain valid until their matching one-time free; freed storage is reusable, but WebAssembly memory pages do not shrink.
- Transform capacity growth releases superseded WebAssembly blocks only after replacement allocation succeeds; renderer destruction releases every scratch chunk.
- Transform indices map TypeScript `Transform` objects to WebAssembly transform slots.
- Disposed transforms throw on later use.
- Transform parenting rejects cycles.
- The renderer calls transform updates before reading world matrices for draw lists.
- Packed model-uniform offsets satisfy the device's dynamic-uniform alignment, and each submitted transform maps to one model/normal record for the frame.
- Transparent object-family lists use the same total-order comparator as the global fixed-head merge, including deterministic cross-family ties.
- Cached opaque instance runs are reused only while exact membership, geometry, instance-buffer generation, and world matrices remain unchanged.
- Splatfield and transparent 3D latticespace sorted indices are reused only while their sort revision, count, camera matrix, and object transform inputs remain unchanged; writes to caller-supplied splat GPU buffers invalidate reuse only through `SplatField.markDataDirty()`, latticespace sort revisions track only the geometry that sort keys read, and writing opaque identity indices invalidates the transparent order.
- 3D latticespace render, picking, and occlusion vertex stages share one visibility rule (mask, `valueRange`, non-finite values, and internal faces) and collapse every vertex of a hidden primitive to `(2, 2, 2, 1)`, outside the clip volume, while 2D latticespaces apply the same filters per fragment.
- Latticespace shaders read `cell_mask` only when the uniform's mask-presence flag is set, every path that changes mask presence marks that uniform dirty, and shaders therefore never read the renderer's placeholder mask.
- Render-only previous-frame occlusion culling reuses hierarchy data only when viewport size, hierarchy layout, camera type, view-projection matrix, and occluder signature still match; otherwise it is skipped for that frame.
- Render-only occlusion filtering never runs for picking or warmup.
- Placeholder pipelines exist only while render warmup plans or compute warmup records, and never reach a pipeline cache or a GPU command.
- A synchronous kernel or GPU ndarray call during warmup compiles on demand, and its pipeline is never replaced by a later asynchronous result.
- Warmup never holds renderer scratch memory across an await.
- Warmup keeps every pipeline that compiled and rejects with all of the failures.
- Geometry and materials use reference counts, and meshes release references on destruction.
- `Scene.getBounds()` flushes pending transforms before Rust reads world matrices, and its result equals the union of the world bounds of its objects.
- A failed `Geometry.update()` changes nothing, and explicit geometry bounds are never overwritten by an update.
- A geometry's WebAssembly bounding box always matches its bounds, survives GPU device changes, and is freed exactly once with the last reference.
- Mesh drawlists never depend on the remembered mesh order for correctness, and that order is dropped as soon as the scene's revision changes.
- Skinned meshes without joints or with a disposed joint are never frustum culled, shadow fitting skips disposed joints, and Rust never reads the transform slot of a disposed joint for culling or shadow fitting.
- Imported glTF node visibility has local and effective state; effective visibility fans out to attached meshes and lights, while cameras remain importable and unaffected by visibility.
- Scene lighting uniform data currently uses at most eight non-ambient lights.
- WebGPU buffer readback requires buffers with copy-source usage.
- Buffer writes are padded to four-byte alignment where needed.
- Opaque occluder capture uses only coverage-safe subsets of meshes, pointclouds, glyphfields, nodelinks, and latticespaces; splatfields are currently excluded from occlusion capture and render-only occlusion filtering.
- Picking attributes for pointclouds, glyphfields, nodelinks, splatfields, and latticespaces depend on retained CPU-side records.
- Pointcloud, glyphfield, nodelink, splatfield, and latticespace external GPU buffers are borrowed by default and are destroyed only when their ownership options request it.
- Shader uniform layouts, TypeScript packing code, and WGSL structs must match.
- Colormap lookup tables are sRGB-encoded RGBA8 uploaded as `rgba8unorm-srgb`, so every colormap-sampling shader receives linear values, and caller-supplied external colormap views must also sample to linear values; see `./typescript/graphics/color.ts` and `./tests/color.test.js`.

## 2. Codebase

### 2.1. Public API and entry points

Architectural role:

- Implements the Public API area in the diagram.
- Creates runtime objects and exposes factory helpers.
- Re-exports types and classes from the rest of `./typescript/`.

Important files:

- `./typescript/index.ts`: main module export surface. Check this file before adding or renaming public classes, descriptors, or helper functions.
- `./typescript/index.iife.ts`: browser global entry point for IIFE bundles. It imports the public API and attaches it for script-tag examples and bundles.
- `./typescript/core/engine.ts`: `WasmGPU` runtime class, factory methods, frame loop, renderer delegation, picking wrappers, interop accessors, and destruction.

Common interactions:

- `./typescript/index.ts` imports from every public subsystem.
- `./typescript/core/engine.ts` creates `Renderer`, `Compute`, `ScaleService`, scene objects, cameras, controls, overlays, annotations, glTF helpers, and animation objects.
- Examples under `./examples/` use the exported API directly.

### 2.2. Runtime and renderer

Architectural role:

- Implements the WebGPU Engine and most Browser Resources areas in the diagram.
- Reads scene and graphics data.
- Writes WebGPU commands, GPU buffers, caches, timing data, and pick results.

Important files:

- `./typescript/core/renderer.ts`: public `Renderer` class and orchestrator. It creates the WebGPU device and context, configures limits, owns renderer state, coordinates the helper modules below, preserves the public renderer API surface, and keeps render, warmup, resize, pick wrapper, and destroy sequencing in one place.
- `./typescript/core/scratch.ts`: growable per-renderer WebAssembly scratch memory for frame preparation.
- `./typescript/core/resources.ts`: renderer-global buffers, fallback textures, object IDs, model matrix packing, and uniform writes.
- `./typescript/core/timing.ts`: GPU timestamp-query setup and readback.
- `./typescript/core/postprocessing.ts`: current SMAA resource creation, resize, and execution.
- `./typescript/core/transmission.ts`: transmission target lifecycle and transmissive draw detection.
- `./typescript/core/shadows.ts`: lazy shadow resource lifecycle, directional fitting and stabilization, metadata packing, caster collection, caster pipelines, and depth-pass encoding.
- `./typescript/core/drawlists.ts`: drawitem pools, remembered mesh order, drawlist building, shared sphere culling, skinned culling, and transparent merged execution.
- `./typescript/core/pipelines.ts`: lookup and creation of every cached renderer pipeline and shader module, and the asynchronous compilation behind warmup.
- `./typescript/core/materials.ts`: material pipeline, bindgroup, blend, and cull helpers.
- `./typescript/core/objects.ts`: mesh, pointcloud, glyphfield, nodelink, splatfield, and latticespace helpers, including renderer-private sort state.
- `./typescript/core/picking.ts`: pick target resources, pick queries, pick draw execution, and pick pipelines.
- `./typescript/core/occlusion.ts`: render-only previous-frame occlusion resource lifecycle, hierarchy validity checks, conservative opaque filtering, capture/readback, and occlusion pipelines.
- `./typescript/core/transform.ts`: global transform store and `Transform` class. It stores transform data in WebAssembly memory and calls Rust transform functions.
- `./typescript/core/stats.ts`: frame and GPU timing counters plus the nested public culling stats display used by the runtime.
- `./typescript/utils/index.ts`: shared internal helpers used across subsystems.

Contributors should inspect `./typescript/core/renderer.ts` together with the object class, material class, and shader file for any feature that changes draw behavior. Renderer changes often affect tests, examples, and shader layouts.

### 2.3. Scene and world objects

Architectural role:

- Implements the Object & Data Model area in the diagram.
- Supplies renderable and pickable objects to the renderer.
- Contains scene composition, renderable object types, bounds helpers, cameras, controls, lights, picking types, and selection helpers.

Important files:

- `./typescript/world/scene.ts`: `SceneObject` base class with object lifetime and scene membership, the object registry, search and traversal by kind, the scene revision, light packing, and bounds collection.
- `./typescript/world/mesh.ts`: material and geometry references, skin attachment, morph runtime state, and per-object shadow caster/receiver flags.
- `./typescript/world/pointcloud.ts`: point data, GPU-buffer upload, CPU-array upload, WASM-memory upload, scale source metadata, bounds, and picking records.
- `./typescript/world/glyphfield.ts`: glyph instance data, geometry modes, GPU-buffer upload, CPU-array upload, WASM-memory upload, scale source metadata, bounds, and picking records.
- `./typescript/world/nodelink.ts`: node and edge data, rendering modes, GPU-buffer upload, CPU-array upload, WASM-memory upload, scale source metadata, bounds, and picking records.
- `./typescript/world/splatfield.ts`: Gaussian splat data, direct colors, spherical harmonic coefficient data, GPU-buffer upload, CPU-array upload, WASM-memory upload, bounds, color-space handling, and picking records.
- `./typescript/world/latticespace.ts`: regular 2D/3D cell data, X-fastest indexing, masks, GPU-buffer upload, CPU-array upload, WASM-memory upload, analytic bounds, scale and colormap state, and picking records.
- `./typescript/world/camera.ts`: base, perspective, and orthographic cameras.
- `./typescript/world/controls.ts`: navigation controls, orbit controls, trackball controls, fly controls, pointer and keyboard input, damping, pointer lock, and scene fitting.
- `./typescript/world/light.ts`: ambient, directional, point, and spot lights plus glTF light transform binding helpers.
- `./typescript/world/picking.ts`: pick result types, region query types, and `SelectionStore`.
- `./typescript/world/bounds.ts`: bounds helpers.

Common interactions:

- `./typescript/core/renderer.ts` reads visible world objects and their GPU resources.
- `./typescript/gltf/import.ts` creates and mutates world objects from assets.
- `./typescript/overlay/annotation/` creates marker objects and reads picking results.
- `./typescript/scaling/` reads scale source descriptors from pointclouds, glyphfields, nodelinks, latticespaces, and data materials.

### 2.4. Graphics data

Architectural role:

- Implements mesh data, materials, textures, color maps, color palettes, color conversions, animation, skinning, and morph target support.
- Supplies GPU resources and uniform data to the renderer.
- Reads WebAssembly helpers for bounds, normals, animation, and math.

Important files:

- `./typescript/graphics/geometry.ts`: vertex data, index data, RGBA color channels, CPU-only per-vertex values, WASM-memory upload, in-place updates, data revision, tangent generation, normal generation, bounds, morph target arrays, GPU buffers, reference counting, primitive geometry factories, and plotting factories for curves with profiles and end caps, height-scaled surfaces, parametric surfaces, and complex surfaces.
- `./typescript/graphics/material.ts`: material base class, unlit material, standard material, data material, custom material, layout planning, uniform packing, texture references, bind groups, and reference counting.
- `./wgsl/graphics/standard*.wgsl`: canonical standard material mesh, instanced, skinned-4, skinned-8, and transmission shader bodies, while `material.ts` performs narrow declaration/sample-path specialization from these sources.
- `./typescript/graphics/texture.ts`: texture descriptors, image loading, strict decode policy, GPU texture upload, mipmap generation, sampler setup, fallback behavior, and destruction.
- `./typescript/graphics/color.ts`: built-in color maps and color palettes, caller-built maps from stops and palettes, sRGB-encoded lookup tables, optional external GPU texture views, GPU resource caching, GPU-matching CPU sampling, and color utilities for CSS parsing, sRGB and OKLab conversion, palette swatches, and domain coloring.
- `./typescript/graphics/animation.ts`: animation clips, players, skins, skin instances, transform sampling, morph weight sampling, and bone buffer updates.

Common interactions:

- `./typescript/core/renderer.ts` reads graphics data and binds buffers, textures, samplers, and material uniforms.
- `./typescript/gltf/import.ts` creates geometry, materials, textures, animations, skins, and morph data.
- `./wgsl/graphics/` must match material and geometry layouts.
- Tests under `./tests/material.test.js`, `./tests/color.test.js`, `./tests/geometry.test.js`, `./tests/mesh.test.js`, `./tests/renderer.test.js`, and `./tests/gltf.test.js` cover important behavior.

### 2.5. Compute, ndarray, and scaling

Architectural role:

- Implements the Compute subsystem, N-dimensional array model, readback ring, scratch allocator, and Scaling service areas in the diagram.
- Stores device and queue references for compute work.
- Creates compute pipelines and buffer wrapper objects; returned wrappers own or reference their WebGPU handles.
- Supplies data scaling for visual objects and data materials.

Important files:

- `./typescript/compute/index.ts`: `Compute` facade, buffer creation, pipeline creation, dispatch helpers, readback rings, the `compute.ndarray` namespace, the GPU ndarray engine it shares with the kernels, asynchronous warmup of built-in pipelines, and blitter creation.
- `./typescript/compute/buffer.ts`: storage and uniform buffer wrappers.
- `./typescript/compute/pipeline.ts`: compute pipeline wrapper, bind group creation, the cache that compiles built-in pipelines on demand or asynchronously, and the recorder that requests pipelines for warmup.
- `./typescript/wgsl/index.ts`: public WebGPU interop barrel export.
- `./typescript/wgsl/interop.ts`: shared explicit bind group layout helpers, resource types, normalization, and validation.
- `./typescript/compute/dispatch.ts`: compute pass encoding.
- `./typescript/compute/workgroups.ts`: workgroup normalization, size, count, and folding helpers.
- `./typescript/compute/kernels.ts`: built-in compute kernels that stage, bind, and write back operands through the shared GPU ndarray engine, with whole-array reductions and `dot` partials as adapters over its reductions.
- `./typescript/compute/readback.ts`: asynchronous readback ring whose reads all copy their source at call time into an idle slot, chosen by scanning from the cursor, or a transient staging buffer when every slot is busy.
- `./typescript/compute/scratch.ts`: shared per-`Compute` scratch allocator for parameter regions and pooled temporaries.
- `./typescript/compute/ndarray.ts`: CPU and GPU ndarray classes, dtype handling, shape and stride validation, deterministic WebAssembly-backed CPU allocation lifetime, borrowed views, the `NdarrayNamespace` behind `compute.ndarray`, transfers, and the WebAssembly and WebGPU transformation and reduction engines, the latter shared by `Compute` between `compute.ndarray` and `compute.kernels` together with the pipeline cache it owns.
- `./typescript/compute/blit.ts`: RGBA8 compute output blitting.
- `./typescript/scaling/service.ts`: cached statistics requests over GPU data.
- `./typescript/scaling/transform.ts`: scale transform packing and CPU-side helpers.
- `./typescript/scaling/types.ts`: scaling descriptors and enums.
- `./typescript/scaling/index.ts`: scaling exports.

Common interactions:

- `./typescript/world/pointcloud.ts`, `./typescript/world/glyphfield.ts`, `./typescript/world/nodelink.ts`, `./typescript/world/latticespace.ts`, and `./typescript/graphics/material.ts` expose scale sources.
- `./typescript/overlay/legendLayer.ts` reads scaling and colormap state for legends.
- WGSL kernels under `./wgsl/compute/` implement GPU work, including the `gather` and `resize` entry points of `./wgsl/compute/ndarray.wgsl`, the `reduce`, `reduceShared`, and `reducePartials` entry points of its fragment `./wgsl/compute/ndarray-reduce.wgsl`, and the `affine` and `zscore` entry points of its fragment `./wgsl/compute/ndarray-affine.wgsl`, used by `compute.ndarray` and by kernel staging, write-back, and reductions.
- Caller-authored compute WGSL may use automatic pipeline layouts or explicit layouts and borrowed resources from `webgpuInterop`, but execution remains owned by `Compute` and `ComputePipeline`.

### 2.6. Asset loading and glTF

Architectural role:

- Implements the asset loading, glTF accessor, and importer areas in the diagram.
- Converts asset data into scene, graphics, splatfield, animation, camera, and light objects.
- Uses Rust for hot accessor conversion paths.

Important files:

- `./typescript/gltf/index.ts`: public glTF exports.
- `./typescript/gltf/types.ts`: loaded asset, descriptor, accessor, and extension types.
- `./typescript/gltf/loader.ts`: asset loading, buffer loading, image loading, and resource resolution.
- `./typescript/gltf/glb.ts`: binary GLB parsing.
- `./typescript/gltf/uri.ts`: URI handling.
- `./typescript/gltf/accessors.ts`: accessor decoding, padded matrix compaction, sparse handling, and conversion.
- `./typescript/gltf/import.ts`: conversion from loaded asset data to scene resources, transfer-function-aware texture caching, and extension compatibility assessments.

Common interactions:

- `./typescript/gltf/import.ts` creates objects from `./typescript/world/` and `./typescript/graphics/`.
- `./typescript/gltf/accessors.ts` calls Rust accessors through `./typescript/wasm/index.ts`.
- `KHR_gaussian_splatting` mesh primitives import into `SplatField` scene objects for the supported Gaussian splat subset.
- Unsupported optional `KHR_gaussian_splatting` primitive features are skipped with warnings rather than converted to fallback pointclouds.
- glTF animation pointers compile to existing transform and morph paths when possible and to JavaScript setters for imported nodes, materials, cameras, and lights.
- Material extension import must match `StandardMaterial` fields and renderer shader support. Valid combinations within WebGPU's guaranteed baseline limits of 16 sampled textures and 16 samplers per shader stage report `"supported"`, and over-baseline combinations report `"partial"`.
- glTF changes should be checked against `./tests/gltf.test.js` and `./examples/gltf.html`.

### 2.7. Overlays and annotations

Architectural role:

- Implements overlay framework, annotation store, annotation toolkit, and DOM layers in the diagram.
- Reads camera state, viewport data, scene objects, controls events, picking results, scale state, and colormaps.
- Mutates DOM nodes and annotation records.

Important files:

- `./typescript/overlay/index.ts`: overlay exports.
- `./typescript/overlay/types.ts`: layer, anchor, legend, and overlay descriptors.
- `./typescript/overlay/system.ts`: overlay root, ID lookup and enabled-state registry, dirty tracking, resize and scroll observers, controls binding, and coalesced update loop.
- `./typescript/overlay/projection.ts`: world-to-screen projection helpers.
- `./typescript/overlay/pool.ts`: DOM element pooling.
- `./typescript/overlay/axisTriadLayer.ts`: axis triad DOM layer.
- `./typescript/overlay/gridLayer.ts`: grid DOM layer.
- `./typescript/overlay/legendLayer.ts`: legend DOM layer for explicit and data-driven sources.
- `./typescript/overlay/annotation/store.ts`: annotation records and revisions.
- `./typescript/overlay/annotation/toolkit.ts`: high-level annotation operations and pointer interaction.
- `./typescript/overlay/annotation/markerRenderer.ts`: marker scene objects.
- `./typescript/overlay/annotation/labelLayer.ts`: annotation label DOM layer.
- `./typescript/overlay/annotation/units.ts`: units and formatting helpers.

Common interactions:

- Annotation picking calls runtime picking methods from `./typescript/core/engine.ts`.
- Marker rendering mutates scenes under `./typescript/world/scene.ts`.
- Legends read data from graphics and world objects.
- Controls under `./typescript/world/controls.ts` drive dirty updates during camera interaction.

### 2.8. Python, WebAssembly, and WebGPU interop

Architectural role:

- Implements the Python/Pyodide, external WebAssembly, and WebGPU interop toolkits.
- Moves strided Pyodide buffers to and from canonical CPU and GPU ndarrays in both directions, preserving their layout or materializing it intentionally, separately wraps foreign WebAssembly memory, and adapts caller-defined WebGPU layouts and borrowed resources for the existing compute and rendering systems.
- Interop layers describe or adapt foreign data and resources, whereas the canonical WasmGPU subsystems retain responsibility for allocation, ownership, scheduling, pipeline integration, rendering, compute dispatch, and lifetime.

Important files:

- `./typescript/python/index.ts`: instance-bound buffer resolution by byte extent, layout orders, copy policy, and the import, update, and export API over canonical ndarrays.
- `./python/interop.py`: NumPy-side helper for order, copy, and casting policies, cast-site and compaction rules, export allocation, and `view()` index translation.
- `./typescript/wasm/index.ts`: exports for the WebAssembly driver and the WebAssembly interop.
- `./typescript/wasm/interop.ts`: external WebAssembly module wrappers, descriptor resolution, typed memory views, raw byte reads, UTF-8/DataView helpers, and shared external memory validation/count helpers used by geometry, pointcloud, glyphfield, nodelink, and splatfield upload paths.
- `./typescript/wgsl/index.ts`: exports the WebGPU interop.
- `./typescript/wgsl/interop.ts`: WebGPU buffer, sampler, texture-view, bind-group resource, and layout vocabulary plus normalization, validation, and common binding-layout helpers.

Common interactions:

- Python interop uses the existing compute device, queue, readback ring and its snapshot path, `compute.ndarray` namespace and its module-level layout helpers, and canonical `CPUndarray` and `GPUndarray` implementations rather than maintaining a separate ndarray or lifetime model.
- `./typescript/compute/ndarray.ts` uses WebAssembly memory for CPU ndarray storage.
- `./typescript/core/transform.ts`, `./typescript/graphics/geometry.ts`, `./typescript/graphics/animation.ts`, and `./typescript/gltf/accessors.ts` call Rust helpers through `./typescript/wasm/index.ts`.
- External WebAssembly views can feed existing object and buffer upload paths without transferring ownership of the foreign memory.
- Compute pipelines consume WebGPU interop layouts and resources for caller-authored WGSL while retaining responsibility for pipeline creation, bind groups, and dispatch.
- `CustomMaterial` consumes WebGPU interop layouts and borrowed resources for caller-authored rendering WGSL while the renderer retains responsibility for pipeline integration and render passes.
- WebGPU interop accepts native descriptor shapes and raw `GPUBindGroupLayoutEntry` values for less-common binding kinds, and it does not own a device or queue, reflect or rewrite WGSL, pack arbitrary caller structs, or introduce a separate rendering or compute engine.
- `./scripts/build-rust-wasm.js` creates generated WebAssembly files consumed by `./typescript/wasm/index.ts`.

### 2.9. Rust driver

Architectural role:

- Implements the WebAssembly Driver area in the diagram.
- `./typescript/wasm/driver.ts` is the TypeScript layer over the generated WebAssembly output of the Rust.
- Provides exported functions for allocation, transforms, math, bounds, culling, normals, accessors, animation, and ndarray layout and transformations.
- Mutates WebAssembly memory owned by the current WebAssembly instance.

Important files:

- `./typescript/wasm/driver.ts`: internal "glue" between the TypeScript and Rust sides of the overall system, `WasmSlice`, `WasmHeapArena`, the frame arena, loader integration that instantiates `./wasm/wasm.wasm` directly or falls back to `./wasm/wasm.js`, the typed views and array wrappers it builds over the raw exports of either path, and grouped Rust function wrappers.
- `./rust/Cargo.toml`: Rust crate metadata and release profile.
- `./rust/src/lib.rs`: module wiring and exported entry points.
- `./rust/src/heap.rs`: checked heap allocation and reclamation through Rust's global allocator.
- `./rust/src/transform.rs`: transform composition and world propagation.
- `./rust/src/mat4.rs`, `./rust/src/vec3.rs`, and `./rust/src/quat.rs`: math helpers.
- `./rust/src/ndarray.rs`: shape, stride, and offset helpers; strided copies and casts that walk the destination in its memory order through one kernel per dtype pair, identity pairs sharing one copy kernel per element size, with cache-blocked transposes, broadcast fills, and explicit WebAssembly SIMD for 4-byte transposes and for contiguous runs of these casts: `u8` and `i8` to `f64`, saturating `f32` to 8-, 16-, and 32-bit integers, saturating `f64` to 32-bit integers, `f64` to `f32` (including reversed sources and `c128` to `c64`), and `f64` to `c64`, keeping the generic per-axis path for destinations that may overlap themselves, so every path writes the same bytes; and padding, affine normalization, multi-axis resizing and resampling, and axis reductions in one canonical order.
- `./rust/src/mesh.rs`: normal generation.
- `./rust/src/accessors.rs`: glTF accessor conversion, generalized padded-layout compaction/deinterleaving, sparse patching, and numeric conversion.
- `./rust/src/anim.rs`: animation sampling and joint matrix generation.
- `./rust/src/bounds.rs`: geometry, pointcloud, and glyph bounds helpers, the union of transformed object boxes behind scene bounds, and the extents of skinned bounding spheres along directions.
- `./rust/src/cull.rs`: frustum plane extraction, sphere culling, skinned mesh culling by posed joints, and conservative hierarchical-Z occlusion culling over packed world-space spheres.
- `./rust/src/shared.rs` and `./rust/src/utils.rs`: shared Rust helpers.
- `./rust/src/tests/`: native Rust conformance tests for portable algorithms and edge cases.

Common interactions:

- TypeScript calls Rust through the bindings that `./typescript/wasm/driver.ts` builds over the raw exports of `./wasm/wasm.wasm` or, as a fallback, of the generated `./wasm/wasm.js`.
- `./scripts/build-rust-wasm.js` compiles the Rust crate and emits generated files under `./wasm/`.
- Native tests exercise portable Rust computation without converting native pointers to the WebAssembly ABI's 32-bit offsets.
- `./tests/wasm.test.js` validates the compiled function ABI, that the generated bridge and declarations expose exactly the memory and the raw Rust functions, heap allocations, frame arena behavior, representative pointer-based calls, and that the driver downloads only `wasm.wasm` when it can fetch it.
- Changes to Rust exports must be reflected in TypeScript wrappers and tests.

### 2.10. WGSL shaders

Architectural role:

- Implements renderer, picking, material, world-object, compute, scaling, blit, and post-processing GPU programs.
- Must match TypeScript bind group layouts, buffer layouts, vertex layouts, and uniform packing. Mesh material variants carry a four-component vertex color stream through unlit, standard, transmission, instanced, and skinned paths before alpha testing.

Important directories:

- `./wgsl/core/`: core render support shaders such as SMAA, mesh picking, mesh occlusion capture, and occlusion hierarchy reduction.
- `./wgsl/effects/`: directional shadow depth shaders for static, instanced, skinned-4, and skinned-8 meshes plus the injected standard material receiver sampling path.
- `./wgsl/graphics/`: material shaders, standard and transmission shader variants, data material shaders, mipmap generation, and custom material defaults.
- `./wgsl/world/`: pointcloud, glyphfield, nodelink, splatfield, latticespace, picking, private object-family sort key generation, and occlusion capture shaders.
- `./wgsl/compute/`: compute kernels for scans, histograms, compaction, radix sort, scaling, blitting, contiguous and strided elementwise and matrix arithmetic, LU factoring/solving, and ndarray gathering, casting, padding, normalization, resampling, and reductions, where `ndarray-reduce.wgsl` and `ndarray-affine.wgsl` are fragments that compile appended to `ndarray.wgsl`.

Common interactions:

- `./typescript/core/renderer.ts` and the internal renderer helper modules under `./typescript/core/` import render shaders.
- `./typescript/compute/kernels.ts` imports compute shaders, and `./typescript/compute/ndarray.ts` imports `./wgsl/compute/ndarray.wgsl`, `./wgsl/compute/ndarray-reduce.wgsl`, and `./wgsl/compute/ndarray-affine.wgsl`.
- `./typescript/wgsl/interop.ts` supplies shared explicit layout and resource normalization to compute pipelines and `CustomMaterial`, but it does not inspect shader source.
- `./esbuild.config.js` minifies WGSL imports during bundling.

### 2.11. Examples

Architectural role:

- Demonstrate public API usage and browser workflows.
- Provide automated integration coverage and manual visual coverage for runtime, rendering, controls, picking, overlays, scaling, compute, glTF, and examples that combine several subsystems.

Important files:

- `./examples/benchmark.html`: performance benchmarking WasmGPU against Three.js and Babylon.js for both rendering and computing.
- `./examples/controls.html`: camera controls and interaction.
- `./examples/esm.html`: ES module bundle usage.
- `./examples/iife.html`: IIFE bundle usage.
- `./examples/gltf.html`: glTF loading and import.
- `./examples/overlay.html`: overlay layers.
- `./examples/picking.html`: picking and selection.
- `./examples/scaling.html`: scaling and colormap behavior.
- `./examples/fluid.html`, `./examples/galaxy.html`, `./examples/graphing.html`, `./examples/lego.html`, `./examples/mandelbulb.html`, `./examples/protein.html`, `./examples/quantum.html`, `./examples/terrain.html`, `./examples/tomography.html`: larger rendering and compute examples.

Examples import built bundles from `./release/`. When source changes public behavior, update examples when preparing a release or when a specific example fix is needed.

### 2.12. Tests

Architectural role:

- Validate selected public API behavior and internal behavior through Node and Rust test files.
- Cover renderer setup, geometry, mesh behavior, materials, glTF import, accessors, compute behavior, transforms, math, controls, scaling, overlays, annotations, picking data, and scientific visualization primitives.
- Keep the manually generated Rust-to-WebAssembly function bridge synchronized with the compiled module and its TypeScript declarations.

Important files:

- `./rust/src/tests/*.rs`: native Rust conformance tests run by `npm run test:rs`.
- `./tests/*.test.js`: Node tests which are browser modules loaded one per isolated Playwright browser page by `npm run test:js`.
- `./tests/manifests/setup.spec.js`: independent Playwright setup suite that verifies the secure browser origin, WebGPU adapter and device creation, command submission, real-canvas presentation, and complete examples-manifest coverage before the primary suites run.
- `./tests/manifests/runner.spec.js`: Playwright entry point that discovers test modules, forwards browser and WebGPU diagnostics, records device and queue-submission counts, and imports each module in isolation.
- `./tests/manifests/suites.js`: single source of truth for example files, page titles, readiness signals, bounded example-specific timeouts, browser-module discovery, and expected-count invariants used by setup coverage, execution, report provenance, and merging.
- `./tests/manifests/examples.spec.js`: Playwright entry point that loads each manifest example in an isolated page, checks browser, network, and WebGPU diagnostics, waits for completed GPU work, and exercises stable user-facing interactions. Examples retain their normal production workloads and live external resources during these tests.
- `./tests/utils/`: dual-runtime Playwright and browser-safe assertions, terminal formatting, WebGPU instrumentation and device lifecycles, deterministic random data, approximate comparisons, scoped real canvases, narrowly focused observable canvas doubles, compute-buffer readback, and other reusable test helpers. Test modules bind test-specific helpers first, call `setupTest()` once when shared initialization is needed, then bind and validate subsystem exports before entering numbered theme blocks.
- `./playwright.config.js`: discovers Node-side `./tests/manifests/*.spec.js` entry points and pins the independent setup, runner, and examples projects, local origin, selected browser, browser-specific WebGPU launch configuration, isolation, retries, reports, traces, and screenshots. `WASMGPU_BROWSER` selects `chromium`, `firefox`, or `webkit`, and `WASMGPU_FORCE_FALLBACK_ADAPTER=1` makes the test monitor require Firefox's fallback adapter.
- `./scripts/configure-firefox-webgpu.js`: installs the startup-only Firefox WebGPU preferences that the Windows Firefox CI job needs before the browser launches.
- `./scripts/serve-tests.js`: minimal same-origin static server for test modules, bundled JavaScript, generated WebAssembly, declarations, and WGSL assets. Benchmark runs start it with an opt-in flag that also makes every page cross-origin isolated, while tests and examples keep the default environment without isolation.
- `./scripts/merge-test-reports.js`: serves as the Playwright provenance reporter, cleans aggregate output before full runs, validates report completeness, and combines the independently generated setup, JavaScript, and example blob reports.
- `./tests/wasm.test.js`: WebAssembly ABI, generated-binding, heap, frame arena, and external-module interop coverage.
- `./tests/wgsl.test.js`: checks shader-module compilation and diagnostics plus WebGPU interop behavior through the selected Playwright browser's WebGPU implementation. It does not construct pipelines or validate shader interfaces against TypeScript bind group, vertex, override-constant, or render-target descriptors, so focused subsystem tests cover those integration contracts.
- `./.github/workflows/test.yaml`: GitHub Actions workflow for automatically running tests on every push and pull request.

The CI selection table below makes the platform decision explicit instead of treating the eighteen-entry operating-system, architecture, and browser product as uniformly useful. A row is included only when GitHub supplies the host, Playwright supplies a native browser for that architecture, WebGPU is expected to exercise WasmGPU rather than fail at browser setup, and the row adds material coverage. Chromium supplies the portable operating-system and CPU-architecture baseline, while Firefox is retained on its supported Windows and Apple Silicon targets. Linux Firefox remains outside CI while its WebGPU implementation exhibits external backend failures, Playwright's WebKit embedder does not expose WebGPU even on a host where Safari supports it, and Windows ARM64 remains outside CI because Playwright currently supplies x64 rather than native ARM64 Windows browser packages. GitHub's `windows-2025` AMD64 image is the available Windows Server 2025 surrogate for the Windows 11 rows rather than a literal Windows 11 client installation.

✅ marks a combination that is expected to work, ❌ marks a combination that is not expected to work, ⚠️ marks a combination that has known support or reliability limitations, while ❓ marks a combination whose hosted graphics environment must be confirmed by its real GitHub Actions execution.

| Candidate job | Hosted runner | Native browser | WebGPU ready | Adds distinct coverage | Stable setup | In CI workflow |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Windows 11 AMD64 Chromium | ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Windows 11 AMD64 Firefox | ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Windows 11 AMD64 WebKit | ⚠️ | ✅ | ❌ | ⚠️ | ❌ | ❌ |
| Windows 11 ARM64 Chromium | ⚠️ | ❌ | ❓ | ⚠️ | ❌ | ❌ |
| Windows 11 ARM64 Firefox | ⚠️ | ❌ | ❓ | ⚠️ | ❌ | ❌ |
| Windows 11 ARM64 WebKit | ⚠️ | ❌ | ❌ | ⚠️ | ❌ | ❌ |
| Ubuntu 24 AMD64 Chromium | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Ubuntu 24 AMD64 Firefox | ✅ | ✅ | ⚠️ | ✅ | ⚠️ | ❌ |
| Ubuntu 24 AMD64 WebKit | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Ubuntu 24 ARM64 Chromium | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Ubuntu 24 ARM64 Firefox | ✅ | ✅ | ⚠️ | ✅ | ⚠️ | ❌ |
| Ubuntu 24 ARM64 WebKit | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| MacOS 26 AMD64 Chromium | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| MacOS 26 AMD64 Firefox | ✅ | ✅ | ⚠️ | ⚠️ | ⚠️ | ❌ |
| MacOS 26 AMD64 WebKit | ✅ | ✅ | ❌ | ⚠️ | ❌ | ❌ |
| MacOS 26 ARM64 Chromium | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| MacOS 26 ARM64 Firefox | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| MacOS 26 ARM64 WebKit | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ |

`npm run test` first removes prior aggregate artifacts, then uses an ordinary npm command chain to check Rust formatting, run Clippy over all native targets and the WebAssembly library with and without SIMD, run the Rust tests, run the setup checks, the fast browser-module tests, and the slower example tests, and merge reports. The chain stops at the first failing command. `npm run test:setup`, `npm run test:js`, and `npm run test:ex` select only their respective Playwright projects, so development iteration does not implicitly rerun setup or examples. The full command and CI explicitly sequence setup before the primary suites. In CI, setup is a prerequisite for the browser-module, example, and merge steps, preventing an unavailable WebGPU implementation from turning every subsequent test into a timeout; after setup passes, the browser-module and example suites still run independently so both can retain diagnostics if either fails.

Playwright owns each test server it starts and shuts it down after its suite; a server explicitly started with `npm run test:js:serve` remains open until that command is stopped. Each invocation writes separate HTML, blob, attachment, and provenance records; merging rejects missing, filtered, listed-only, or incomplete runs before combining all three blob reports under `./playwright-report/combined/`. Before diagnostics are asserted, every monitored queue is settled so late uncaptured WebGPU errors and device losses are observable.

The CI workflow in `./.github/workflows/test.yaml` runs seven explicit platform/browser entries. Every entry uses one short-circuiting command chain to check Rust formatting, run Clippy with warnings denied over all native targets and the WebAssembly library with and without SIMD, and run the native Rust tests before the browser suites; this preserves fail-fast behavior under the Windows PowerShell runner as well as Unix shells. A successful Rust step is an explicit prerequisite for browser setup, while the browser-module and example suites remain independent after setup succeeds so both can retain diagnostics if either fails.

CI runs on software WebGPU adapters: Chromium uses bundled SwiftShader on Windows and MacOS and Mesa Lavapipe inside Xvfb on Linux, while Firefox uses its own WebGPU implementation, and the Windows Firefox job, whose VM has no Firefox-compatible hardware adapter, selects Firefox's WARP fallback adapter through the startup preferences of `./scripts/configure-firefox-webgpu.js` and `WASMGPU_FORCE_FALLBACK_ADAPTER=1`. `./playwright.config.js` and `./.github/workflows/test.yaml` hold the per-platform launch details. This is test-harness policy rather than a WasmGPU public API change, and applies consistently to setup, browser modules, renderer creation, and examples.

When a fallback adapter is required, the setup suite verifies that it was selected, so browser startup restrictions remain distinguishable from WasmGPU failures in the job log. The monitor classifies errors emitted during an explicit renderer-teardown scope separately, and the runner filters only one exact Firefox teardown diagnostic from that collection while every other monitor error remains active.

The suite tests WasmGPU in its production execution environment: a real DOM, browser WebAssembly, browser image/canvas APIs, and `navigator.gpu`. Renderer-facing integration themes and example tests use real canvas contexts, so controlled doubles remain only where a test must inspect configuration calls, swapchain acquisition counts, injected picking results, event-listener ownership, or similar isolated contracts. Each test module and example gets a fresh page and requests its own device, preventing mutable DOM, WebAssembly, and GPU state from leaking between tests. Example tests keep normal data sizes and live external dependencies and fail on page crashes, uncaught exceptions, console errors, failed requests, uncaptured WebGPU errors, unexpected device loss, missing completed GPU work, and failed readiness or interaction assertions, while reporting warnings without failing on them. Tests use generated or bundled files when needed.

If a change modifies Rust exports, generated WebAssembly bindings, renderer behavior, glTF import, shader layouts, public descriptors, or examples, add or update focused tests where the current test setup can exercise the behavior.

### 2.13. Benchmarks

Architectural role:

- Provides local developer infrastructure for repeatable performance measurement, scaling observation, and regression analysis.
- Executes the built production bundle in a Playwright-managed Chromium browser with WebGPU and analyzes preserved JSON measurements separately with Python.

Important files and directories:

- `./benchmarks/harness/`: Node browser orchestration, launch flags, native-adapter and cross-origin isolation policy, warmup, calibration, and sample lifecycle, GPU-side batch timing, rounds and pooling, statistics and noise metrics, structured reporting, and shared browser-side execution.
- `./benchmarks/harness/git.js`: read-only Git provenance for each run, detection of the `benchmarks` checkout, and release registration in `releases.json`.
- `./benchmarks/manifest.js` and `./benchmarks/**/*.bench.js` files: explicit registration plus self-contained definitions for representative subsystem workloads.
- `./benchmarks/machine.example.json`: committed template for required manually declared machine facts, as the completed `./benchmarks/machine.local.json` is ignored.
- `./benchmarks/analysis/`: Python post-processing that creates Markdown summaries by default with only the standard library, and PNG plots with NumPy and Matplotlib when `--plots` or `--plots-only` is passed. `compare.py` reuses the summary's run loader to compare two groups of runs with bootstrap confidence intervals per case, or to measure how consistent several runs are.
- `./benchmarks/reports/`: a folder that `main` ignores entirely and that is normally the checkout of the `benchmarks` branch, holding chronological local or opt-in tracked run directories at `YYYY/MM/DD/HH-MM-SS/`. Each stores its environment manifest and per-benchmark JSON logs under `logs/`, a Markdown summary at the run root, and optional PNG charts under `plots/`. Tracked artifacts use `.bench` before the extension and are committed on `benchmarks`, whereas local artifacts use `.bench.local` and are ignored by that branch's `.gitignore`. `plots/` directories are ignored in every run, because plots can be regenerated from the JSON logs. `releases.json` at its root maps each release to its official report folder.

Benchmarks import `./release/WasmGPU.js`, use quick workloads by default, and accept `--full` for larger workloads, more samples, and repeated rounds. Executable files follow `./benchmarks/<subsystem>/<owner>-<operation>-<type>.bench.js`, and `./benchmarks/harness/` defines how samples are warmed up and timed. `--tracked` selects trackable report filenames and cannot be combined with the diagnostic-only fallback override, `--plots` adds plots to the automatic summary, and `--benchmark` selects individual benchmarks by name. Native hosts launch local Chromium, while under WSL2 the harness automatically drives native Windows Chrome or Edge over the Chrome DevTools Protocol against the WSL-served bundle, which `--windows-browser` and `--linux-browser` override; adapter validation is identical for either launch path. Reports distinguish controller and browser environments and record the actual WebGPU adapter separately from the physical GPU. Normal and tracked runs reject unidentified, software, and fallback adapters. Benchmark pages are served cross-origin isolated so that the browser clock is fine-grained, runs refuse to start without isolation, and manifests record the measured clock resolution. Both launch paths pass the same flags that disable browser background throttling. Every benchmark type is batched to a minimum measurement interval, with repetitions calibrated once per case after a warm-up that lasts for both a minimum count and a minimum time, and every sample is kept. Latency, frame, and end-to-end benchmarks report the mean time per operation and also time each operation and its last queue submission. Frame definitions separate rendering from waiting for GPU completion, so the harness submits each sample's frames back to back and waits for completion once per sample, which reports sustained frame time. GPU measurements wait for submitted work where completion is part of the stated metric, and benchmarks that wait for the harness device are also timed on the GPU with timestamp queries around each sample's batch, which excludes the browser's completion-notification delay while wall-clock time stays the primary result. Each round probes that delay at its start and end. Full mode repeats the selected suite in several rounds, each in a fresh page with its own setup and warm-up, and pools their samples, and summaries flag noisy cases and add GPU timing and per-operation tables. Resources owned by a workload are destroyed during teardown.

Every run manifest records Git provenance from `./benchmarks/harness/git.js`: the measured commit, whether the working tree had uncommitted changes outside the `./release/` and `./wasm/` build outputs, whether the commit is on `origin/main` as of the last fetch, which release it is, if any, and the repository URL, or `null` when Git is unavailable. Summaries of runs with provenance link the measured commit in a `Commit:` line, and older reports have none. Tracked runs only warn, at the start and again at the end, about uncommitted changes, a commit that is not yet on `origin/main`, and a `./benchmarks/reports/` that is not the `benchmarks` checkout. A tracked run of the release commit for the version in `./package.json`, recognized by its `chore(release): v<version>` subject or its `v<version>` tag, registers itself in `releases.json`. Every tracked run ends by printing the commands that commit its report on `benchmarks` with the measured commit's full message and push it. `./benchmarks/README.md` describes the setup and workflow.

### 2.14. Documentation and website

Architectural role:

- Contains release-facing documentation and website source.
- Uses built bundles and examples when the website is generated.

Important files and directories:

- `./README.md`: release-facing project overview. It currently describes v0.11.0.
- `./CHANGELOG.md`: release notes through the latest documented release.
- `./CONTRIBUTING.md`: shorter contributor guide for questions, issues, feature requests, and code contributions.
- `./website/docs/`: MkDocs documentation source.
- `./website/home/`: homepage source copied to the website root during generation.
- `./website/examples/`: examples page source copied beside the generated example pages.
- `./website/performance/`: performance page source with benchmark data and charts fetched dynamically from the `benchmarks` branch.
- `./website/build/`: generated website output.
- `./mkdocs.yaml`: MkDocs configuration for documentation pages.
- `./scripts/build_website.py`: website build script. It copies website files, assets without `./assets/videos/`, examples, performance, and `./release/WasmGPU.min.js`, rewrites the copied examples from local `./release/` imports to the pinned `./release/` URLs, runs MkDocs, and copies the assets including `./assets/videos/` only into the documentation output. It refuses to build when a video, caption, or poster that the documentation references is missing.
- `./scripts/website_videos.py`: documentation video generator. It renders the narrated overview videos, WebVTT captions, and poster title cards with Manim and offline Kokoro text-to-speech, bootstraps its own Python 3.11-3.13 virtual environment under `./tools/videos/`, and is run with `npm run videos`.
- `./scripts/videos_branch.py`: overview media publisher and fetcher. `npm run videos:publish` builds the local `videos` branch from the rendered files without pushing it, and `npm run videos:fetch` copies the published files into `./assets/`.
- `./.agents/skills/maintain-docs/`: OpenAI Codex skill for auditing, writing, refining, maintaining, and verifying Markdown documentation under `./website/docs/` and the narrated overview videos generated by `./scripts/website_videos.py`.
- `./.github/workflows/website.yaml`: GitHub Pages workflow for website deployment. It checks out the `videos` branch beside `main` and copies its media into `./assets/` before building. Because a push to `videos` does not trigger it, it can also be run manually through `workflow_dispatch`.

`./scripts/build_website.py` writes generated website output under `./website/build/`. That directory is not present in the codebase unless the website build has been run locally.

The documentation index page and the eight section index pages under `./website/docs/` embed the generated overview videos from `./assets/videos/` with their WebVTT captions and poster title cards. These media come from the `videos` branch rather than `main`.

`./website/docs/`, `./website/home/`, `./website/examples/`, `./website/performance/`, `./README.md`, and `./CHANGELOG.md` are release-facing sources. They are often updated significantly during release work, not for every source change.

The `$maintain-docs` skill exists to keep the large Markdown reference and the overview videos aligned with the current public API without replacing source inspection or human review. Its `release`, `maintain`, `refine`, and `verify` modes, the release approval checkpoint, and the audit and refine ledgers it writes under the gitignored `./.cache/` directory are defined in `./.agents/skills/maintain-docs/SKILL.md`. `refine` mode runs separate quality passes over documentation that an earlier pass wrote, and requires the human to stage earlier passes first so that each pass's changes stay distinguishable. The skill may edit the video sections of `./scripts/website_videos.py` and render the videos, uses `npm run website` only as a build check, uses only read-only git commands apart from `git restore`, and does not update this file.

### 2.15. Build, generated, and release files

Architectural role:

- Defines TypeScript, Rust, WebAssembly, bundle, package, and website build behavior.
- Produces generated WebAssembly files and distributable bundles.

Important files and directories:

- `./.cargo/config.toml`: shared Cargo policy for warning-free local compilation, the Rust target directory, future-incompatibility reporting, MSRV-aware dependency resolution, the crates.io protocol, and the WebAssembly linker.
- `./rust-toolchain.toml`: pinned Rust development toolchain, rustfmt and Clippy components, and the `wasm32-unknown-unknown` standard-library target.
- `./package.json`: npm scripts and package metadata.
- `./rust/Cargo.toml`: Rust crate metadata and release profile.
- `./tsconfig.json`: TypeScript compiler settings.
- `./esbuild.config.js`: bundle configuration, release banner metadata, WGSL loader, minification, and copy steps from `./wasm/` to `./release/`.
- `./scripts/build-rust-wasm.js`: Rust-to-WebAssembly build script. It invokes Cargo, generates `.wasm`, `.wat`, a JavaScript loader that embeds the binary as base64 and exports only the memory and the raw Rust functions, and matching declaration output, can run WebAssembly optimization tooling, and reports the raw, gzip, and brotli sizes of the binary and the loader on every build.
- `./wasm/`: generated WebAssembly loader, binary, text format, and declarations.
- `./release/`: bundled ESM and IIFE JavaScript files plus WebAssembly copies.
- `./.agents/skills/prepare-release/`: OpenAI Codex skill for auditing, preparing, and verifying versioned WasmGPU releases after engine source is finalized.
- `./rust/target/`: local Rust build output when present. This is build output rather than source.

`./wasm/` and `./release/` are checked-in release artifacts. Development builds can modify them, and `npm run restore` restores them via Git.

The `$prepare-release` skill exists to coordinate versioned release housekeeping around engine source that the human considers finalized. Its `audit`, `prepare`, and `verify` modes, defined in `./.agents/skills/prepare-release/SKILL.md`, respectively audit the release delta and stop for approval, update versions, release-facing files, release metadata in this file, the checked-in release artifacts, and any stale overview-video renders, and check release readiness without editing. The skill treats engine source defects as release blockers, does not perform Markdown documentation or video narration maintenance, does not run benchmarks, uses only read-only git commands apart from `git restore`, and does not commit, tag, push, publish, or create a GitHub release.

Cargo commands invoked from the repository root or `./rust/` inherit the repository Cargo policy and rustup toolchain selection. Package and release-profile settings remain in `./rust/Cargo.toml`, while dynamic WebAssembly SIMD, shared-memory, memory-limit, and post-processing variants remain owned by `./scripts/build-rust-wasm.js`. `npm run lint:rs` also lints the SIMD build through a `target.wasm32-unknown-unknown.rustflags` override, which an exported `RUSTFLAGS` would silently replace.

### 2.16. Assets and repository metadata

Architectural role:

- Supplies website and example assets plus repository-level configuration.

Important files and directories:

- `./assets/`: static images and assets used by documentation, the website, or examples.
- `./assets/videos/`: generated MP4 documentation overview videos and their WebVTT captions. This directory and the `./assets/images/website-video-*.png` poster title cards are generated locally or fetched from the `videos` branch, and are ignored on `main`.
- `./assets/fonts/`: Montserrat and Ubuntu Mono fonts with their OFL and UFL license texts, used by logo and video generation.
- `./LICENSE.md`: project license (MPL-2.0).
- `./.gitignore`: ignored build and local files.
- `./.gitattributes`: line endings, linguist options, and generated files.
- `./.github/`: workflow configuration.

The repository has three long-lived branches:

- `main` is the source of everything except the overview media and the tracked benchmark reports.
- `videos` holds the current overview videos, captions, and poster title cards at the same paths as in the `main` working tree, plus a short `README.md`. It is always exactly one commit with no parent, which `npm run videos:publish` replaces and is pushed to the remote with `--force-with-lease`. It is never tagged, merged, or branched from, so replaced renders do not accumulate in clones.
- `benchmarks` holds the tracked benchmark reports at `./YYYY/MM/DD/HH-MM-SS/`, plus a short `README.md`, a `.gitignore` for local artifacts and plots, and `releases.json`. It is checked out at `./benchmarks/reports/` as a worktree inside the `main` working tree. It is add-only: each commit adds one report and reuses the full commit message of the `main` commit that the report measured, and the branch is never force-pushed, rebased, tagged, or merged.

The history of `main` before the commit on December 7, 2026 contains small text stubs in place of past MP4 renders and benchmark plot PNGs. Each stub names its path, original blob, and original size. Up to the commit on December 14, 2026 that moved them to the `benchmarks` branch, the history of `main` also holds the tracked benchmark reports at their old `./benchmarks/reports/YYYY-MM-DD/HH-MM-SS/` paths.

These files are not part of the runtime architecture, but they affect packaging, website output, and repository maintenance.

## 3. Guidelines

### 3.1. Start with local context

Read `./CONTRIBUTING.md` first for the shorter contributor-facing guide. It covers asking questions, reporting issues, requesting features, and contributing code.

Before changing a subsystem, inspect the source files that own it, the renderer or compute paths that call it, related WGSL, related tests, and at least one example that uses it. Use the current source as the main reference when release-facing documentation describes an older version.

For history context, inspect recent commits touching the same area. History is useful for renamed files, release-update patterns, commit style, and files that often change together. Current source wins when history and source differ.

### 3.2. Code style and formatting

Match the code around the change. The TypeScript source currently uses strict compiler settings, explicit descriptor types, classes for runtime objects, private fields where useful, and targeted helper functions. Rust code uses small modules with exported `extern "C"` functions for WebAssembly entry points. WGSL files keep shader logic close to the subsystem that imports it.

`./package.json` defines `npm run fmt:rs` for checking Rust formatting and `npm run lint:rs` for running Clippy over all native targets and the WebAssembly library, with and without SIMD, with warnings denied. Use TypeScript, Rust, and WGSL formatting that is consistent with nearby lines and files.

Do not add broad rewrites while making a focused change. Renderer, transform, compute, glTF, and shader changes should stay close to the behavior being changed.

### 3.3. Public API behavior

Treat exports from `./typescript/index.ts` and runtime factories in `./typescript/core/engine.ts` as public API. Preserve names, descriptor fields, default values, return shapes, and error behavior unless the change is intentionally public.

When public behavior changes, update tests and examples that use that behavior. Update release-facing files when preparing a release or when a specific small fix requires it. Do not rely on `./README.md` alone for current architecture, because it only describes the latest release while the source tree contains all of the unreleased work.

### 3.4. TypeScript changes

For TypeScript changes:

- run `npm run build:ts` for type checking;
- add or update `./tests/*.test.js` when behavior is testable in the current Node setup;
- check object lifetime and `destroy()` paths when adding GPU resources;
- keep renderer, compute, and transform hot paths allocation-conscious;
- update exports in `./typescript/index.ts` when adding public functionality;
- update IIFE exposure through `./typescript/index.iife.ts` when needed.

When changing renderer paths, inspect the object class, material class, texture path, shader variants, and tests together. Renderer changes often depend on matching layouts across TypeScript and WGSL.

### 3.5. Rust changes

For Rust changes:

- use rustup so `./rust-toolchain.toml` selects the pinned development compiler, rustfmt and Clippy components, and WebAssembly target;
- edit source under `./rust/src/`;
- add portable algorithm coverage under `./rust/src/tests/` and WebAssembly-only ABI coverage in `./tests/wasm.test.js`;
- update TypeScript wrappers in `./typescript/wasm/index.ts` or `./typescript/wasm/interop.ts` when exports change;
- run `npm run fmt:rs` and `npm run lint:rs` before committing Rust changes;
- run `npm run build:rs` to regenerate WebAssembly files;
- run `npm run test:rs` for native Rust checks and `npm run test` after wrapper changes;
- keep pointer, length, dtype, stride, and alignment assumptions explicit at call sites.

Rust heap allocation/free calls must use the same pointer, allocator family, and byte or element count exactly once. In user code, prefer `driver.frame` for per-frame data and `WasmHeapArena` for grouped temporary allocations; renderer internals use `ctx.scratch`. If allocation semantics change, update `./typescript/wasm/driver.ts`, interop callers, WebAssembly tests, and this file.

### 3.6. WGSL changes

For WGSL changes:

- update matching TypeScript bind group layouts, vertex layouts, uniform packing, and pipeline creation;
- check shader imports in `./typescript/core/renderer.ts`, `./typescript/compute/kernels.ts`, or related subsystem files;
- keep material and picking variants aligned when adding geometry attributes or object types;
- keep shadow receiver injection aligned across standard material static, instanced, skinned-4, skinned-8, and transmission variants, and keep shadow caster vertex inputs aligned with geometry, morph, and skin sources;
- run `npm run build:js` when checking bundling and WGSL import handling.

Shader changes are often coupled to tests that validate material defaults, renderer behavior, glTF import, nodelink picking, scaling kernels, or compute kernels.

### 3.7. Memory and per-frame work

Reason explicitly about data ownership and lifetime:

- TypeScript typed arrays may copy into WebAssembly memory, GPU buffers, or both.
- WebAssembly frame arena slices expire on reset, which happens before each `run()` callback and before a `render()` outside `run()`.
- Renderer internals allocate per-frame memory from `ctx.scratch`, never from `driver.frame`, and must not keep it past the current render, pick, or warmup preparation.
- Allocate all WebAssembly memory first and create typed views afterward, since any allocation can detach existing views.
- WebAssembly heap slices remain valid until explicitly freed; their storage may be reused immediately afterward, while the grown WebAssembly memory pages remain allocated to the instance.
- `WasmHeapArena` slices expire when the arena resets or is destroyed, and destroying the arena releases its backing heap allocation for reuse.
- Python interop owns no separate memory handles, as returned `CPUndarray` and `GPUndarray` objects follow their canonical destruction and readback rules; its staging arrays and temporaries live only within one call (GPU ones until the commands that read them are submitted), while the high-water marks they leave in the WebAssembly heap, the Pyodide heap, and the readback ring's grown slots never shrink.
- ndarray views borrow their root's storage and never free it; destroying a view releases only the shape and stride arrays a CPU view allocated on first access, while destroying the root invalidates every view.
- Each `Compute` owns its scratch allocator, which retains idle GPU temporaries and parameter blocks up to `scratch.maxRetainedBytes`, never destroys a temporary that a caller's encoder used, and leaves each encoder's parameter blocks to the garbage collector with that encoder; CPU resize intermediates live only within their call, under the soft `ndarray.maxCPUIntermediateBytes` cap.
- `CPUndarray`, animation, skin, renderer scratch, geometry scratch, and glTF import paths release the WebAssembly allocations they own; borrowed external WebAssembly views are never freed by those consumers.
- The active global transform store and the frame arena retain their current backing storage for the WebAssembly module lifetime, while superseded transform capacity and scoped scratch blocks are reclaimed.
- GPU buffers need correct usage flags for writes, copies, storage binding, vertex binding, index binding, uniform binding, or readback.
- Textures may be pending upload while render paths use fallback resources.
- Pick attribute records may require CPU data retention.
- Shadow texture arrays and metadata/model/view buffers are renderer-owned and lazy; configuration changes and final renderer destruction must release incompatible or final resources without taking ownership of configured lights.

Avoid unnecessary allocations in frame loops, draw-list building, transform updates, GPU readbacks, compute dispatch, and overlay updates. Reuse existing pools, caches, scratch buffers, and renderer scratch memory where those patterns already exist.

### 3.8. Examples, documentation, and release-facing files

Update examples when a public API change affects example code, when a new public feature needs a usage reference, or when an example is part of release work. Examples import `./release/` bundles, so source-only changes may not appear in examples until bundles are rebuilt.

Release-update convention:

- `./release/` and `./wasm/` contain build bundles and binaries and are updated only when a new WasmGPU version is released.
- `./website/` contains the website and documentation and is usually updated significantly only when a new WasmGPU version is released.
- `./CHANGELOG.md` is usually updated significantly only when a new version is released.
- `./README.md` is usually updated significantly only when a new version is released.
- The generated documentation videos, captions, and title cards are release-facing website assets, usually regenerated only when a new version is released. They are published on the `videos` branch and never committed to `main`.
- The release commit sets `BENCHMARK_VERSION` in `./website/performance/script.js` to the new version. After it is pushed, a tracked full benchmark of that commit should be run, which registers itself in `releases.json`, and the report should be committed on the `benchmarks` branch with the message `chore(release): v<version>`.
- Small fixes to those files may happen outside a release, such as typo fixes or small bug and documentation corrections.
- `./ARCHITECTURE.md` is different: update it whenever there is a significant source-code architecture change, not only when preparing a release.

Do not update `./README.md`, `./CHANGELOG.md`, `./website/`, `./release/`, or `./wasm/` for every source change. Update `./ARCHITECTURE.md` for significant architecture changes. Update release-facing files when preparing a release or when a specific small fix requires it.

Use the OpenAI Codex `$maintain-docs` skill for work under `./website/docs/` and on the overview video narration, in the `release`, `maintain`, `refine`, or `verify` mode described in `./.agents/skills/maintain-docs/SKILL.md`.

Use the OpenAI Codex `$prepare-release` skill for versioned release preparation after engine source is finalized, in the `audit`, `prepare`, or `verify` mode described in `./.agents/skills/prepare-release/SKILL.md`. The two skills are independent and do not invoke or depend on one another; they share only the overview-video render record format.

Before `$maintain-docs` `release` mode or any `$prepare-release` mode runs with an AI agent, a human developer must update the release version in `./package.json` and `./package-lock.json` and the `Latest release` line at the top of this file. Both skills verify those values, take the intended release date from that line, and stop if they disagree.

### 3.9. Generated files and release artifacts

`npm run build:rs` updates generated WebAssembly files under `./wasm/`. `npm run build:js` updates bundles under `./release/`. `npm run build` runs the Rust, TypeScript, and bundle steps.

During non-release development, generated changes under `./wasm/` and `./release/` may be local build output. Use `npm run restore` to restore those directories from Git when generated output is not part of the intended change. Changes to `./wasm/` and `./release/` should normally only be part of a release commit.

During an approved `$prepare-release` `prepare` run, update the target release version and date in the `releaseBanner` literal in `./esbuild.config.js` before running `npm run build`. The JavaScript build automatically emits that banner followed by one empty line at the start of `./release/WasmGPU.js`, `./release/WasmGPU.min.js`, `./release/WasmGPU.iife.min.js`, and `./release/wasm.js`. Note that the binary `./release/wasm.wasm` should remain unbannered. Do not manually edit generated files under `./release/` or `./wasm/`. `$prepare-release` `verify` mode does not run `npm run build` because verification must preserve the prepared artifacts.

Release preparation makes sure the overview videos are current so that the human can publish them before pushing the release commit, although they do not count toward release metrics. It derives the homepage's bundle metrics and release-delta counts from the final bannered artifacts and the complete workspace as `./.agents/skills/prepare-release/SKILL.md` defines, uses `npm run website` only as a build-process check because visual website and video approval remains manual, and does not run benchmarks.

`npm run videos` regenerates the documentation videos, captions, and title cards under `./assets/` from `./scripts/website_videos.py`, which keeps each video's narration, on-screen content, and `# Sources:` comment in its own banner-delimited section. Intermediate media, the voice cache, the text-to-speech model, and the virtual environment stay in the gitignored `./tools/videos/` directory. Generated video outputs should not be edited by hand. The title and end cards read the version from `./package.json`, so every release re-renders the videos after the version is bumped; both skills record renders in the gitignored `./.cache/videos-v<version>.json` and re-render only videos that are stale for the current version.

Generated media, benchmark reports, and benchmark plots never go into `main`. After reviewing a render, it is published with `npm run videos:publish`, which replaces the local `videos` commit and prints the push command. Push `videos` before the `main` commit that depends on it, or run the website workflow manually after updating `videos` alone. Tracked benchmark reports are committed on the `benchmarks` branch, and benchmark plots stay local and are regenerated with `python benchmarks/analysis/report.py <run-directory> --plots-only`.

Website generation uses `npm run website`, which runs `./scripts/build_website.py`. Fresh clones need `npm run videos:fetch` first, because the overview media are not on `main`. That script reads `./release/WasmGPU.min.js`, copies assets and examples, rewrites the copied examples from their local `./release/` imports to the pinned v0.11.0 CDN `./release/` URLs, and writes output under `./website/build/`. The repository examples therefore exercise the current local bundles, while the generated website examples continue to exercise the documented v0.11.0 release.

### 3.10. Validation commands

Use the commands from `./package.json`:

| Command | Use |
| --- | --- |
| `npm run dev` | Run `npm run build` and `npm run test` and `npm run restore`. |
| `npm run build` | Run Rust build, TypeScript check, and bundle build. |
| `npm run build:rs` | Compile Rust with `./scripts/build-rust-wasm.js`. |
| `npm run build:ts` | Type-check TypeScript with `./tsconfig.json`. |
| `npm run build:js` | Bundle the package with `./esbuild.config.js`. |
| `npm run test` | Check formatting and linting, then run all of the Rust and Node tests. |
| `npm run test:rs` | Run Rust tests under `./rust/src/tests/`. |
| `npm run test:clean` | Remove prior test reports before a new full run. |
| `npm run test:setup` | Run Node tests for the setup of `npm run test:js` and `npm run test:ex`. |
| `npm run test:js` | Run Node tests under `./tests/*.test.js` with Playwright Chromium. |
| `npm run test:ex` | Run Node tests under `./examples/` with Playwright Chromium. |
| `npm run test:merge` | Merge all three of the Node test reports after they run. |
| `npm run test:js:headed` | Run the Node tests with a visible Chromium window. |
| `npm run test:js:debug` | Run the Node tests with Playwright's interactive debugger. |
| `npm run test:js:serve` | Serve the repository locally for the Node tests. |
| `npm run test:report` | Open the latest combined test report generated by `npm run test`. |
| `npm run test:setup:report` | Open the latest test report generated by `npm run test:setup`. |
| `npm run test:js:report` | Open the latest test report generated by `npm run test:js`. |
| `npm run test:ex:report` | Open the latest test report generated by `npm run test:ex`. |
| `npm run restore` | Restore `./wasm/` and `./release/` from Git. |
| `npm run fmt` | Check formatting. |
| `npm run fmt:rs` | Check Rust formatting with rustfmt. |
| `npm run lint` | Check linting. |
| `npm run lint:rs` | Check Rust linting with Clippy. |
| `npm run bench` | Run the quick benchmark suite and report. |
| `npm run bench -- --full` | Run the full benchmark suite and report. |
| `npm run bench -- --full --tracked` | Run the full benchmark suite and report and include it in Git. |
| `npm run bench -- --plots` | Run the quick benchmark suite and report with plots. |
| `npm run bench -- --benchmark=<name>` | Run one benchmark by name. |
| `npm run bench:render` | Run render benchmarks. |
| `npm run bench:compute` | Run compute benchmarks. |
| `npm run bench:math` | Run math benchmarks. |
| `npm run bench:objects` | Run objects benchmarks. |
| `npm run bench:scaling` | Run scaling benchmarks. |
| `npm run bench:gltf` | Run glTF benchmarks. |
| `npm run bench:interop` | Run interop benchmark. |
| `npm run bench:interact` | Run interact benchmarks. |
| `python benchmarks/analysis/compare.py <runs...> --vs <runs...>` | Compare two groups of benchmark runs. |
| `npm run website` | Build the website into `./website/build/`. Fresh clones need `npm run videos:fetch` first. |
| `npm run videos` | Generate the documentation overview videos, captions, and title cards via `./scripts/website_videos.py`. |
| `npm run videos:fetch` | Copy the published overview media from the `videos` branch into `./assets/`. |
| `npm run videos:publish` | Replace the local `videos` branch with the current overview media, without pushing it. |
| `npm run logo` | Regenerate logo raster assets via `./scripts/rasterize_logo.py`. |

The appropriate minimum depends on the change. Documentation-only changes usually need Markdown review. TypeScript behavior changes need at least `npm run build:ts` and focused tests. Rust, shader, or bundle changes need the matching build steps.

### 3.11. Commit messages

Recent history mostly follows Conventional Commits:

- preferred pattern: `type(scope): subject`;
- common types: `feat`, `fix`, `test`, `docs`, `chore`, `refactor`, and `perf`;
- scopes are file or folder names without extensions, such as `renderer`, `gltf`, `material`, `nodelink`, `examples`, or `rust`;
- subjects are usually lowercase, concise, and have no final period;
- release commits use a pattern like `chore(release): v0.11.0`.

Examples from repository history include:

- `feat(latticespace): add WebGPU lattice space rendering`
- `feat(compute): add optimized batched LU factor and solve kernels`
- `refactor(renderer): split into modules`
- `fix(gltf): stabilize variants, skins, geometry, & morph rendering`
- `fix(wasm): add deterministic resource lifetimes`
- `test(material): cover defaults, uniforms, shaders, data, colormaps, & cleanup`
- `bench(suite): cover compute kernels, data transfer, render objects, culling, & effects`
- `docs(examples): update terrain with fly controls`
- `perf(rust): optimize transforms, cullings, animations, normals, & ndarrays`
- `feat(effects): add directional shadow mapping`
- `chore(build): bump Rust from v1.93.0-2021 to v1.97.1-2024`
- `chore(release): v0.11.0`

Use a commit body when the subject cannot explain the change, especially for API behavior, memory ownership, generated artifacts, release work, or changes that touch multiple subsystems.

### 3.12. Updating this file

Update `./ARCHITECTURE.md` when source-code architecture changes significantly. Examples include new public subsystems, renamed directories, changed data ownership, new renderer passes, new WebAssembly exports, new shader families, changed build artifact rules, or release conventions that have changed in practice.

When updating this file:

- inspect current source before editing;
- keep the diagram and section order aligned;
- keep the writing style completely unchanged despite the writing substance changes;
- describe current behavior, not only released behavior;
- describe architecture (responsibilities, boundaries, ownership, data flow, cross-subsystem contracts, and where to look) rather than implementation notes;
- leave tuning constants, error formulas, validation order, and step-by-step algorithms to the source, tests, commit messages, or website documentation, and name the guarantee here with a pointer to where it is enforced;
- remove claims that are not visible from source, tests, documentation, build configuration, or git history.

This file (and more broadly, WasmGPU) is available under the [Mozilla Public License 2.0](https://github.com/Zushah/WasmGPU/blob/main/LICENSE.md).
