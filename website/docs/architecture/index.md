# WasmGPU Architecture

## Overview Video

<video controls preload="metadata" poster="../assets/images/website-video-architecture.png">
    <source src="../assets/videos/architecture.mp4" type="video/mp4">
    <track kind="captions" src="../assets/videos/architecture.vtt" srclang="en" label="English">
</video>

## Diagram

The diagram below reflects the implemented architecture of WasmGPU v0.11.0.

Solid arrows indicate creation, ownership, stored references, or call direction. Dashed arrows indicate data movement through WebAssembly memory or WebGPU resources.

```mermaid
flowchart LR
    subgraph API["Public API"]
        APP["User Application"]
        ENG["WasmGPU v0.11.0"]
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

## Render

Rendering is coordinated by one renderer that owns the WebGPU adapter, device, queue, canvas context, shared bind-group layouts, fallback resources, pipeline caches, shader caches, and size-dependent render targets. At the start of a frame, it updates camera and hierarchy matrices, stages camera, lighting, model, and normal records through the WebAssembly frame arena, and gathers separate draw lists for meshes and each scientific object family. Rust routines provide batched transform, bounds, and frustum work, while an optional hierarchy derived from a previous frame can conservatively remove hidden opaque objects without blocking the current frame. The renderer then prepares directional-shadow layers, reuses compatible opaque instance runs, sorts transparent splats and lattice cells in private GPU paths, and encodes opaque, transmission, transparent, and optional SMAA passes. Picking uses related preparation machinery but separate identifier targets, and asynchronous timing or occlusion readbacks are scheduled after command encoding so they do not become synchronous frame dependencies.

## Compute

The compute service shares the renderer's WebGPU device and queue. Use pipelines, bindings and dispatch helpers to run custom WGSL. Storage wrappers can allocate memory or borrow a range of an existing GPU buffer. The ndarray namespace describes shape, dtype and strides over WebAssembly or GPU storage. Views share bytes, while transfers produce owned copies. Ndarray operations can transform layouts or reduce axes on either backend, and GPU kernels consume ndarrays directly. Asynchronous readback captures queued GPU results when called and delivers the bytes after mapping.

## World

The world architecture uses a scene as the registration container for meshes, five scientific object families, and lights, while spatial hierarchy is carried by transform objects rather than by nested scene nodes. Every transform has JavaScript-facing position, rotation, scale, and parent-child state, but its indexed local and world matrices live in a global structure-of-arrays store in WebAssembly memory. Mutations mark entries dirty, and the store sends ordered hierarchy batches to Rust before rendering. Cameras participate in the same transform system and cache view and projection matrices; perspective and orthographic subclasses supply the projection policy without creating a second scene graph. Ambient, directional, point, and spot lights remain lightweight world objects whose state is packed by the renderer, with a bounded number of local lights entering each frame. Navigation controls attach browser input to camera transforms and notify overlays, while the runtime frame loop resets transient arena memory before invoking application work and rendering.

## Objects

Meshes combine reference-counted geometry and materials with their own transforms. Point clouds, glyph fields, node and edge graphs, Gaussian splats and lattices each own their renderer state and any GPU storage they allocate. Borrowed GPU and WebAssembly sources retain their caller-managed lifetimes. Scalar-rendering paths combine a scale transform with a continuous colormap, and categorical workflows can use discrete palettes. Plot factories build curve and surface geometry, including complex-valued plots with retained CPU samples and baked vertex colors. Retained CPU records also determine which attributes picking can return.

## Interact

Interaction spans a GPU selection path and a DOM overlay path that share camera and object state without sharing ownership. Picking renders object and element identifiers into dedicated offscreen textures, reads back a pixel or selected region, and serializes requests so reusable GPU resources are not raced. The engine translates renderer hits into public results and, when retained CPU records exist, appends object-specific scalar, vector, graph, splat, or lattice attributes. Rectangle and lasso queries feed the same selection model as point queries. Separately, the overlay system creates a managed DOM root beside the canvas, registers layers through system-owned wrappers, observes viewport changes, and invalidates projection work when cameras, controls, layouts, scales, colormaps, or interactions change. Axis, grid, and legend layers plug into that lifecycle. The annotation toolkit owns its own record store and connects pick results to scene marker objects and pooled label elements, keeping annotation data outside the scene’s object arrays.

## Interop

The WebAssembly interop layer wraps foreign instances or memories and resolves functions and globals used as pointers or lengths. Its typed views borrow the foreign memory and can follow growth. The built-in driver initializes separately from the GPU and backs CPU ndarray storage. The Python bridge copies data between NumPy buffers and CPU or GPU ndarrays, using shape and stride metadata to preserve or materialize layouts. The WebGPU helpers normalize bindings for wrapped buffer ranges, textures and samplers before a pipeline or material uses them.

## Math

The math architecture is split between small TypeScript facades and comprehensive Rust files. Vector, quaternion, and matrix modules allocate typed blocks in WebAssembly memory, call precision-specific Rust functions, and copy scalar or fixed-size results back through stable JavaScript wrappers; both single- and double-precision CPU paths are represented. Larger engine subsystems use the same driver for operations where packed memory and batching matter more than object-oriented interfaces. The global transform store supplies structure-of-arrays components and matrices to hierarchy propagation routines, geometry delegates normal and bounds generation, animation delegates joint-matrix assembly, glTF accessors delegate decoding and deinterleaving, ndarray use Rust stride indexing, and the renderer sends packed bounds to frustum culling. Reclaimable heap scopes hold temporary work, while the frame arena supplies short-lived per-frame matrix and culling records. GPU scaling and colormapping form a separate WGSL path, so WebAssembly double precision does not imply native double-precision shader arithmetic.
