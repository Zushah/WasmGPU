<p align="center">
    <a href="https://zushah.github.io/WasmGPU">
        <picture>
            <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Zushah/WasmGPU/main/assets/logo-darkmode.png">
            <img alt="WasmGPU logo" src="https://raw.githubusercontent.com/Zushah/WasmGPU/main/assets/logo-lightmode.png" width="50%">
        </picture>
    </a>
</p>
<p align="center">
    <strong>WebGPU × WebAssembly rendering and computing engine for scientific workloads in the browser</strong><br>
    <a href="https://github.com/Zushah/WasmGPU/releases/tag/v0.11.0"><img src="https://img.shields.io/badge/release-v0.11.0-005a9c?logo=github&logoColor=white" alt="Latest release is v0.11.0"></a>
    <a href="https://raw.githubusercontent.com/Zushah/WasmGPU/v0.11.0/release/WasmGPU.js"><img src="https://img.shields.io/badge/bundle-1.404_MB-654ff0?logo=javascript&logoColor=white" alt="1.404 megabytes bundle size"></a>
    <a href="https://www.npmjs.com/package/@zushah/wasmgpu"><img src="https://img.shields.io/npm/dm/%40zushah%2Fwasmgpu?logo=npm&logoColor=white&color=9b8df5" alt="npm downloads per month"></a>
    <a href="https://www.jsdelivr.com/package/gh/Zushah/WasmGPU"><img src="https://img.shields.io/jsdelivr/gh/hm/Zushah/WasmGPU?color=654ff0&logo=jsdelivr&logoColor=white" alt="jsDelivr requests per month"></a>
    <a href="https://github.com/Zushah/WasmGPU/blob/main/LICENSE.md"><img src="https://img.shields.io/badge/license-MPL--2.0-005a9c?logo=gitbook&logoColor=white" alt="Mozilla Public License 2.0"></a><br>
    <a href="https://zushah.github.io/WasmGPU">https://zushah.github.io/WasmGPU</a><br>
</p><br>

## About

* ⚙️ WebGPU engine in TypeScript.
    - 🌐 **Scene & assets**: Meshes, pointclouds, glyphfields, nodelinks, splatfields, latticespaces, data materials, lights, cameras, glTF 2.0 assets with support for over a dozen extensions, mipmapped texture sampling, transparency including transmission rendering, animations, 4- or 8-influence skinning, rich built-in geometry including cartesian and parametric curves and surfaces as well as complex-valued surfaces for mathematics, and built-in color maps and palettes with sRGB-correct color conversions.
    - 🖼️ **Rendering architecture**: WebAssembly-powered frustum culling, previous-frame occlusion culling, opaque draw batching with automatic instanced rendering, GPU sorting for order-dependent scientific primitives, directional shadow mapping, optional subpixel morphological anti-aliasing, configurable canvas format selection, and GPU ID-pass picking across meshes and scientific primitives for individual or regional queries with typed results.
    - 🧭 **Interaction, overlays, & diagnostics**: Orbit, trackball, and fly controls for orthographic and perspective cameras with bounds-based scene framing and inspection views, plus a composable overlay and annotation toolkit with configurable axis triads, annotated grids, adaptive legends, markers, probes, and measurements.
    - 🧮 **Compute kernels & ndarrays**: Reusable compute pipelines and buffers, validated and folded workgroup dispatches, an extensive kernels library spanning parallel primitives, broadcasting vector and matrix arithmetic over real and complex data types, sorting, scaling, statistics, and linear algebra, a CPU & GPU ndarray abstraction with zero-copy views, transformations, resampling, and reductions, asynchronous readback utilities, and a unified scale-transform model shared across rendering and computing workflows.
    - 🔌 **Flexible interoperability**: Declarative WebGPU bindings, wrapping of external WebGPU storage buffers, direct uploads from external WebAssembly memory, and Python-in-the-browser interoperability that moves NumPy arrays with arbitrary strides, views, and data types to and from CPU & GPU ndarrays under layout, copy, and casting policies.

* 🦀 WebAssembly driver in Rust.
    - 🧱 **Data layout & transforms**: Transforms stored in structure-of-arrays memory with per-index dirty tracking and partial local or world propagation plus model and normal matrix packing, alongside 32-bit and 64-bit vector, quaternion, and matrix floating point math.
    - 🎞️ **Animation & asset hot paths**: Animation sampling and joint-matrix generation executed in WebAssembly together with glTF accessor deinterleaving, sparse patch application, numeric conversion, richer import-side data preparation, and mesh normal generation.
    - 👁️ **Bounds, culling, & visibility**: World-space bounds computation for geometry, pointclouds, glyphfields, nodelinks, splatfields, and latticespaces together with frustum plane extraction, sphere-frustum culling kernels, and CPU-side support for render-only occlusion filtering.
    - 🔗 **Array operations & zero-copy views**: Ndarray indexing, casting, padding, resampling, and reductions over shape-and-stride layouts, plus uniforms and instance data staged as zero-copy views in WebAssembly memory with scoped ABI borrowing, alias-safe operands, explicit typed-slice handles, and refreshable views over external WebAssembly memories.
    - ⚡ **Performance envelope**: Transient work uses a frame arena while persistent allocations use reclaimable heap arenas with deterministic owning-object disposal, and builds are optimized through LLVM, Binaryen, and SIMD128 for higher throughput.

## Architecture

The diagram below reflects the implemented architecture of WasmGPU v0.11.0.

Solid arrows indicate creation, ownership, stored references, or call direction. Dashed arrows indicate data movement through WebAssembly memory or WebGPU resources.

Click [here](https://mermaid.live/view#pako:eNqVWFtz4rgS_isqb9U8KSkwgWTYqlPlgMlQCZeCZKmzm_MgjABvbMtHlpOwU_Pft1u-YCTYCw8z9udWq9X99UX57gRiw52-s43ER7BnUpGnxat8TQj8sny9kyzdE28-_u3VmefrKAzw5dX5XyWDP28-h88vGZfES1OQYSoUiSHkTx9AaMWy-GH-Qt5b1-32dcuQGXkDkBmxQAl5gO3llgW8T7KAJ5ySgMVcMvhfJEqKKKMkCnd7RQnfbnmg4H3HRcyVPFASM8VlyCKUjoSkRPFPlUvQEvNsT0kqwkQFkcg3sCo6pPttyCN4TsAbUZi8UZKlEVMlCk8qDHiWgjmUsCzjioRxKiRszpIw1uelRLxzGbEDYolQJQj7cCnSxkl5ssFHy8srcAy6iK_RQ36yCxNuOOhpNkNXjyS4gkTiRC3-Fv50CN8XsAWXXJohGI3go194i4Bv2cbcYDnwnnwQWgYM3LAjENN3OLkhNfvFX4DQrDgv2aI5H0K-mbyYTmcg5tXeIEqI6C1Uhtx8PHhEfoXBG-6ZqzAK1cEQGswmePSBiNNccfRadsgUj02x-xc85H0Op5RE8kzkMuDAh4TtLIcM5uO53jjFoPOKWZEtOBwvQXAYAgVUsCd42J0UeUqAJUliyz9qBz1ymfAoA56uJZPWiXSsplebMOZJBu5hEWFSgkNjZCEl7yH_AFZ_IUqyJNsKWRANQick2P4CX5ApMY-FrXzhe6jeyw5JsJciEXkG7mCbNQveiAQ_mwuWg4UOvNQnZFEkII-F_AfEHXrPHtJh_TsQC4waMsXIBM9gsWuqt-AWsZ-Xz7MFEu-5OirJYHMO6UOWwjt_xom__AZLJpDR5CNU-7P5f0x8IdM9nBsdmgHREtsH8we0b_6vasOXk-pgOnXiFaSFGgQ2pRDNlEVcKa7jCnyDFMLQZ6anHsfaVaWd4IZMsQSIvAHfmmlW-a6RaNp5ptzTTFPiSUDeS02iXfQ8Iu51q6xp55QPfazJXgAHzGDFhkPDQIu-aOnGEcyFY52vY10mcTsp4sY2UAqKul7nqOkCb-JrWpUaNtr_GRZwxVAD5AeDECdY-IvWoH2qe4Kp62E8fT6WVrsk429Vy3hgZbyODhcE5_8tJOcHtQdX_4sC7y0nxg5DGb5b1WP1zde0-cZZWiUiBhUjlqKzoe4liqhDCl45mxmr0QLcV3cKJnnC9HJdScK_W_288KbLk2RM4YRsd66vrybes85CpmT4CUHh2L0xEv_PMQkTtBzScc-xegVmZFYXi2AIPexT52sGmjf8Smy3wB7VgDZkh4qlhgKWFd9SttnohwQrZhT-UXZiIBqL06gsAZJv8uDceaazxaSqKoUGqCtQ4s8e_uHpGduNziNm5ggWCiYzTnTTKPdNcqAqjFEXE2flTccTnc3lYEEqs2H171ib0J3g678w6372Mh1iBO9Fnmwy2Ay75lnRwcvTkyZKnqk8JkEeRaeF8RKbi2nlXooPHPwWF7J46P8CUg-4AoIPrsFxQpOD51a19Abf_JN-zII9Cq-BC0W71Yg19Czrjp_VBV8XA-05QM0Vc2-5rOckCA-kY9FVgeVgGWpB6qeYOKp6i8NMl-rGwJmKTF1BbmDgy_jqcsDOMWtQ7lqNMI1t34pB4bLXgwiEh3wLtVO-raOck20YRf2fbvzbr6MRhXQQb7z_U-vevb-rXq8-wo3a9930k-ohGD732t3O8GdL6U5ynpQaXXfYuR0eNXq9YWdwWeNNp932bI26CjfsbN8OTuxsdf271mWtrnvT6dhaDxyK4UepcjS6dzt3tcqv3s2wdVll13MHrZatMs0lMKRUed--8xpWwpqR17uo0vXbva5_RiXMCLWNXd9r2uj6PfeiwpshhMf92Yo7XrAo3J8o3I9qApzuq28GFMd_ClM-1WM8xTGd4hBOccIuomwsw6ma4sxMcRamOOdSHF4pDKdUz5AUB8NjPI31MNHRYnajOI1RmKAoDj0UBxhaTCZUDx4UJwmKUwHVnZ1iT6bYdKluqGVwDf26FdKindGiL1HdcSg0DqprNdVFmOqyScvKR3VZK4NrqISKRHWlAXctqS4FVKemDtyJ98Hv5OrqP3h3rSB41BCEwoQwBCaGETEx9LmJ6YCZIMbPxDCcJqb9V4HIkULj1ISKQJko8MWEMJQmBpE1IR1XCxwfT1dhD2fsW5VYhYO91t4V1tgbP585DEicQZGEllJtdWEqMLJG4dmyH59NZ9bYic5aEHa0QM33CsXssNbXYOOkmhIFYeCrjZai1Qdkn0W5GiwyqIJRRMOQCxamc8NCIVdsDLPGQht8gse_EMSiZIENT9fYaVBrWOe4jRYVoCYGVj7LBswsK7CQWUW4Trar4aa5NViur-M4K0OOJdUGocTaIJRcG3w8Zv4RPMb1iGGJtlEo2TUIm1pJWGdRE8RncnV9Gmw8iEmAWuWg6VM8yBn0sfT0BbRpaQ02DlqRsunPCmu6s8aau1RgcxN0mHUgbHHWIbElNJKk-lCwsXBU0ZFOvapxbExnYIObWLTO4EUt0h-wtZ1WMw1jrzs5ZbHp8DQbri8kvsaxiZ4SR8PYbyt4VROi6f6iW5uNrIEezWiATZ7qTSymFZbWsEOdHdzxnL6SOacOXJpihq_OdxR_dfBCCTeBPjziSPTqvCY_YE3Kkl-FiKtlcGnY7Z3-lkUZvOXpBq6kw5DBDeYooi8BA7goKaff1Rqc_nfn0-m73d51t3Pb6t30Or32ba91S52D079qXQPk3n7t9Fqtjuu6nW7vB3X-0Nu2r1ttt_31Fta27u7g3zvq8E0IV-JJ8Yd2_ff2H38C2u8CSQ) to interactively view the diagram if it doesn't properly appear below.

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

## Getting Started

```sh
npm install @zushah/wasmgpu@0.11.0
```

To get started with exploring the comprehensive [documentation](https://zushah.github.io/WasmGPU/docs/), consider visiting the pages for these fundamentals first:
- [`WasmGPU.create`](https://zushah.github.io/WasmGPU/docs/render/wasmgpu-create/)
- [`WasmGPU.compute.ndarray`](https://zushah.github.io/WasmGPU/docs/compute/compute-ndarray/)
- [`WasmGPU.createMesh`](https://zushah.github.io/WasmGPU/docs/objects/wasmgpu-createmesh/)
- [`WasmGPU.createCamera.perspective`](https://zushah.github.io/WasmGPU/docs/world/createcamera-perspective/)
- [`WasmGPU.createControls.orbit`](https://zushah.github.io/WasmGPU/docs/interact/createcontrols-orbit/)
- [`WasmGPU.webassembly`](https://zushah.github.io/WasmGPU/docs/interop/wasmgpu-webassembly/)
- [`WasmGPU.python`](https://zushah.github.io/WasmGPU/docs/interop/wasmgpu-python/)
- [`WasmGPU.math`](https://zushah.github.io/WasmGPU/docs/math/wasmgpu-math/)

Examples:
1. [`./examples/benchmark.html`](https://zushah.github.io/WasmGPU/examples/benchmark.html) to see how the performance of WasmGPU compares to Three.js and Babylon.js for both rendering and computing.
2. [`./examples/esm.html`](https://zushah.github.io/WasmGPU/examples/esm.html) to see how to get started with the ESM build.
3. [`./examples/iife.html`](https://zushah.github.io/WasmGPU/examples/iife.html) to see how to get started with the IIFE build.
4. [`./examples/gltf.html`](https://zushah.github.io/WasmGPU/examples/gltf.html) to see how a glTF model of a T-rex can be loaded, imported, animated, as well as shadow-casted.
5. [`./examples/controls.html`](https://zushah.github.io/WasmGPU/examples/controls.html) to see how the camera controls and navigation functionalities work.
6. [`./examples/picking.html`](https://zushah.github.io/WasmGPU/examples/picking.html) to see how the picking, probing, and selecting utility works.
7. [`./examples/scaling.html`](https://zushah.github.io/WasmGPU/examples/scaling.html) to see how the scaling service and colormapping works.
8. [`./examples/overlay.html`](https://zushah.github.io/WasmGPU/examples/overlay.html) to see how the overlay framework and annotation toolkit works.
9. [`./examples/mandelbulb.html`](https://zushah.github.io/WasmGPU/examples/mandelbulb.html) to see how the compute subsystem can be used to render a Mandelbulb fractal.
10. [`./examples/galaxy.html`](https://zushah.github.io/WasmGPU/examples/galaxy.html) to see how a pointcloud can be used with Python intero via Pyodide and the compute subsystem to render a realistic galaxy.
11. [`./examples/fluid.html`](https://zushah.github.io/WasmGPU/examples/fluid.html) to see how a glyphfield and a pointcloud can be used with Python interop, the compute subsystem, navigation, selection, and overlay features to render a fluid dynamics demo.
12. [`./examples/graphing.html`](https://zushah.github.io/WasmGPU/examples/graphing.html) to see how the mathematical function primitives and data materials can be used with Python interop, navigation, selection, and overlay features to render for a 3D graphing calculator.
13. [`./examples/protein.html`](https://zushah.github.io/WasmGPU/examples/protein.html) to see how a nodelink can be used with Python interop, navigation, selection, colormap, and overlay features to render a visualization of a protein structure (hemoglobin) from the Protein Data Bank.
14. [`./examples/terrain.html`](https://zushah.github.io/WasmGPU/examples/terrain.html) to see how a Gaussian splatfield can be used with a custom material and fly controls to render a procedurally-generated terrain.
15. [`./examples/lego.html`](https://zushah.github.io/WasmGPU/examples/lego.html) to see how a Gaussian splatfield glTF model of a lego set can be loaded and imported.
16. [`./examples/quantum.html`](https://zushah.github.io/WasmGPU/examples/quantum.html) to see how a couple of latticespaces can be used with picking to create a quantum orbitals visualizer.
17. [`./examples/tomography.html`](https://zushah.github.io/WasmGPU/examples/tomography.html) to see how a splatfield and latticespaces can be used with the compute subsystem, navigation, selection, and overlay features to visualize a CT scan.

Here's a super basic example to render a cube:
```js
// Setup
import { WasmGPU } from "@zushah/wasmgpu"; // or from "https://cdn.jsdelivr.net/gh/Zushah/WasmGPU@0.11.0/release/WasmGPU.min.js"
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas, { antialias: true});

// Scene, camera, and controls
const scene = wgpu.createScene([0.05, 0.05, 0.1]);
const camera = wgpu.createCamera.perspective({
    fov: 60,
    near: 0.1,
    far: 1000
});
camera.transform.setPosition(-2, 2, -2);
camera.lookAt(0, 0, 0);
const controls = wgpu.createControls.orbit(camera, canvas);

// Light
scene.addLight(wgpu.createLight.directional({
    direction: [1, -1, -1],
    color: [1, 1, 1],
    intensity: 1.5
}));

// Cube
const cube = wgpu.createMesh(
    wgpu.geometry.box(1, 1, 1),
    wgpu.material.standard({
        color: [1, 0, 0],
        metallic: 0.7
    })
);
scene.add(cube);

// Render
wgpu.run((dt, time) => {
    controls.update(dt);
    wgpu.render(scene, camera);
});
```

Using the IIFE bundle instead of the ESM bundle is exactly the same as above, except you must use an HTML `script` tag instead of a JavaScript `import` statement:
```html
<script src="https://cdn.jsdelivr.net/gh/Zushah/WasmGPU@0.11.0/release/WasmGPU.iife.min.js"></script>
```

## Platform Compatibility

The two tables below reflect the fundamental requirements (as of November 30, 2026) for properly running the latest release of WasmGPU. They have been fact-checked against official online sources from the respective publishers of the web browsers, operating systems, runtimes, and hardware, but they are not a claim that WasmGPU has been tested on all combinations of them.

Browser and driver support naturally changes over time. Therefore, if an entry in the two tables below is inaccurate or misleading, please [open an issue](https://github.com/Zushah/WasmGPU/issues) with as much relevant information as possible, including the web browser, operating system, runtime, hardware devices and drivers, and a minimal reproduction.

### Browser and System Requirements

| Browser | Platform | Status | WebGPU availability |
| :--- | :--- | :---: | :--- |
| Chromium | Windows (AMD64), MacOS, ChromeOS | ✅ | Available by default from Chromium 113 on Windows with a Direct3D 12 adapter, MacOS, and ChromeOS devices with Vulkan support. Use the latest stable browser and current graphics drivers. |
| Chromium | Windows (ARM64) | 🧪 | Disabled by default and available only through an unsafe WebGPU flag. |
| Chromium | Android | ⚠️ | Available from Chromium 121 on Android 12 or newer for supported ARM Mali, Qualcomm Adreno, and Intel GPUs, and from Chromium 139 on Android 16 or newer for supported Imagination GPUs. Samsung Xclipse and other GPU families are not yet generally supported. |
| Chromium | Linux | ⚠️ | Available by default from Chromium 144 on Intel Gen12 or newer GPUs, and from Chromium 147 on NVIDIA driver 535.183.01 or newer under Wayland. Other Linux configurations remain experimental and probably require unsafe browser flags. |
| Firefox | Windows | ✅ | Available by default from Firefox 141. |
| Firefox | MacOS | ⚠️ | Available by default on Apple Silicon from Firefox 145 on MacOS 26 and from Firefox 147 across supported MacOS versions. Other MacOS configurations remain limited to Firefox Nightly. |
| Firefox | Linux | 🧪 | Enabled in Firefox Nightly, but not in stable or beta releases. |
| Firefox | Android | 🧪 | Not enabled by default in Firefox release builds. Firefox Beta and Nightly can expose WebGPU through the `gfx.webgpu.ignore-blocklist` advanced preference. |
| Safari | MacOS 26, iOS 26, iPadOS 26 | ✅ | Available by default from Safari 26 through WebKit's Metal implementation. |
| Other browsers and embedded webviews | Any | ⚠️ | Compatible only when the runtime exposes WebGPU, WebAssembly, and the required browser APIs. Engine support does not guarantee that a particular browser distribution or webview enables WebGPU. |

### Runtime and Hardware Requirements

| Requirement | Compatibility rule |
| :--- | :--- |
| **Secure context** | WebGPU is exposed only in a secure context, so deploy through HTTPS or use a browser-recognized local development origin such as `localhost`, `127.0.0.1`, or a `*.localhost` subdomain. |
| **Browser environment** | Rendering requires a main-thread browser page with `navigator.gpu`, `window`, and a DOM-backed `HTMLCanvasElement`. Offscreen worker rendering is not currently a supported WasmGPU entry point. |
| **WebGPU adapter** | A core WebGPU adapter must be available. WasmGPU does not request WebGPU compatibility mode. The `timestamp-query` and `primitive-index` features are requested only when advertised, as GPU timing needs the former, while mesh-element picking needs the latter. |
| **WebAssembly** | The distributed WebAssembly driver requires WebAssembly with SIMD128 support. Shared WebAssembly memory and cross-origin isolation are not required by the default build. |
| **Graphics card and driver** | Compatibility ultimately depends on the browser accepting the installed graphics card and driver. Unsupported, outdated, remotely virtualized, or browser-blocklisted adapters may cause adapter acquisition to fail even on an operating system marked as available above. |
| **Workload limits** | The adapter must satisfy the buffer and binding limits requested by the application. Large pointcloud, glyphfield, nodelink, splatfield, latticespace, texture, or compute workloads can exceed the resources of otherwise compatible devices. |

## Contributing

Asking questions, reporting bugs, suggesting features, and contributing code is very welcome. The guidelines can be found [here](https://github.com/Zushah/WasmGPU/blob/main/CONTRIBUTING.md).

## Acknowledgements

- [@Zushah](https://github.com/Zushah): main author.
- [@ZacharyVarley](https://github.com/ZacharyVarley): LU factor and solve kernels ([#3](https://github.com/Zushah/WasmGPU/pull/3)) in [`v0.8.0`](https://github.com/Zushah/WasmGPU/releases/tag/v0.8.0).
- [@L1quidH2O](https://github.com/L1quidH2O): optimization of pointcloud shader ([#1](https://github.com/Zushah/WasmGPU/pull/1)) in [`v0.7.0`](https://github.com/Zushah/WasmGPU/releases/tag/v0.7.0).

## License

WasmGPU is available under the [Mozilla Public License 2.0](https://github.com/Zushah/WasmGPU/blob/main/LICENSE.md).
