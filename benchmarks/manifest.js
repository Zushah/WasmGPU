/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import computeSum from "./compute/kernels-sum-f32-throughput.bench.js";
import computeSort from "./compute/kernels-sort-u32-throughput.bench.js";
import ndarray from "./compute/cpundarray-index-get-set-throughput.bench.js";
import computeMin from "./compute/kernels-min-f32-throughput.bench.js";
import computeArgmin from "./compute/kernels-argmin-f32-throughput.bench.js";
import computeArgmax from "./compute/kernels-argmax-f32-throughput.bench.js";
import computeScan from "./compute/kernels-scan-exclusive-u32-throughput.bench.js";
import computeHistogram from "./compute/kernels-histogram-u32-throughput.bench.js";
import computeCompactU32 from "./compute/kernels-compact-u32-throughput.bench.js";
import computeCompactF32 from "./compute/kernels-compact-f32-throughput.bench.js";
import computeSortPairs from "./compute/kernels-sort-pairs-u32-throughput.bench.js";
import computeScaleExtract from "./compute/kernels-scale-extract-f32-throughput.bench.js";
import computeScaleHistogram from "./compute/kernels-scale-histogram-f32-throughput.bench.js";
import computeScaleRemap from "./compute/kernels-scale-remap-f32-throughput.bench.js";
import computeAddF32 from "./compute/kernels-add-f32-throughput.bench.js";
import computeDotF32 from "./compute/kernels-dot-f32-throughput.bench.js";
import computeAxpyF32 from "./compute/kernels-axpy-f32-throughput.bench.js";
import computeMatmulF32 from "./compute/kernels-matmul-f32-throughput.bench.js";
import computeMatmulEncodedF32 from "./compute/kernels-matmul-encoded-f32-throughput.bench.js";
import computeMatmulU32 from "./compute/kernels-matmul-u32-throughput.bench.js";
import computeMatmulC64 from "./compute/kernels-matmul-c64-throughput.bench.js";
import computeLuFactorF32N from "./compute/kernels-lu-factor-f32-n-throughput.bench.js";
import computeLuFactorC64N from "./compute/kernels-lu-factor-c64-n-throughput.bench.js";
import computeLuSolveF32N from "./compute/kernels-lu-solve-f32-n-throughput.bench.js";
import computeLuSolveC64N from "./compute/kernels-lu-solve-c64-n-throughput.bench.js";
import computeLuFactorF32Batch from "./compute/kernels-lu-factor-f32-batch-throughput.bench.js";
import computeLuFactorC64Batch from "./compute/kernels-lu-factor-c64-batch-throughput.bench.js";
import computeLuSolveF32Batch from "./compute/kernels-lu-solve-f32-batch-throughput.bench.js";
import computeLuSolveC64Batch from "./compute/kernels-lu-solve-c64-batch-throughput.bench.js";
import storageBufferWrite from "./compute/storagebuffer-write-throughput.bench.js";
import readbackRingRead from "./compute/readbackring-read-throughput.bench.js";
import ndarrayUpload from "./compute/cpundarray-upload-to-gpu-throughput.bench.js";
import ndarrayReadback from "./compute/gpundarray-readback-to-cpu-throughput.bench.js";
import computeDispatchBatch from "./compute/compute-dispatch-batch-throughput.bench.js";
import computeCreatePipeline from "./compute/compute-create-pipeline-latency.bench.js";
import ndarrayContiguousGPU from "./compute/ndarray-contiguous-gpu-f32-throughput.bench.js";
import ndarrayContiguousCPU from "./compute/ndarray-contiguous-cpu-f32-throughput.bench.js";
import ndarrayCastGPU from "./compute/ndarray-cast-gpu-u8-f32-throughput.bench.js";
import ndarrayCastCPU from "./compute/ndarray-cast-cpu-u8-f32-throughput.bench.js";
import ndarrayContiguousBroadcastCPU from "./compute/ndarray-contiguous-cpu-broadcast-f32-throughput.bench.js";
import ndarrayResizeGPU from "./compute/ndarray-resize-gpu-linear-f32-throughput.bench.js";
import ndarrayResizeCPU from "./compute/ndarray-resize-cpu-linear-f32-throughput.bench.js";
import ndarrayResizeCubicAntialiasGPU from "./compute/ndarray-resize-gpu-cubic-antialias-f32-throughput.bench.js";
import ndarrayResizeCubicAntialiasCPU from "./compute/ndarray-resize-cpu-cubic-antialias-f32-throughput.bench.js";
import ndarrayResizeTrilinearGPU from "./compute/ndarray-resize-gpu-trilinear-f32-throughput.bench.js";
import ndarrayResizeTrilinearCPU from "./compute/ndarray-resize-cpu-trilinear-f32-throughput.bench.js";
import ndarrayResizeTricubicGPU from "./compute/ndarray-resize-gpu-tricubic-f32-throughput.bench.js";
import ndarrayResizeTricubicCPU from "./compute/ndarray-resize-cpu-tricubic-f32-throughput.bench.js";
import ndarraySumCPU from "./compute/ndarray-sum-cpu-f32-throughput.bench.js";
import ndarraySumGPU from "./compute/ndarray-sum-gpu-f32-throughput.bench.js";
import ndarraySumOuterGPU from "./compute/ndarray-sum-gpu-outer-f32-throughput.bench.js";
import ndarrayVarCPU from "./compute/ndarray-var-cpu-f32-throughput.bench.js";
import ndarrayVarGPU from "./compute/ndarray-var-gpu-f32-throughput.bench.js";
import ndarrayMaxGPU from "./compute/ndarray-max-gpu-u16-throughput.bench.js";
import ndarrayNormalizeGPU from "./compute/ndarray-normalize-gpu-f32-throughput.bench.js";
import ndarrayNormalizeZScoreGPU from "./compute/ndarray-normalize-gpu-zscore-f32-throughput.bench.js";
import ndarrayNormalizeMinMaxGPU from "./compute/ndarray-normalize-gpu-minmax-f32-throughput.bench.js";
import ndarrayNormalizeZScoreCPU from "./compute/ndarray-normalize-cpu-zscore-f32-throughput.bench.js";
import ndarrayNormalizeMinMaxU16GPU from "./compute/ndarray-normalize-gpu-minmax-u16-throughput.bench.js";
import math from "./math/mat4-mul-throughput.bench.js";
import mathF32 from "./math/mat4f-mul-throughput.bench.js";
import mathF64 from "./math/mat4d-mul-throughput.bench.js";
import transforms from "./math/transform-set-position-update-all-throughput.bench.js";
import wasmTransfer from "./interop/webassembly-view-copy-throughput.bench.js";
import pythonToCPU from "./interop/python-to-cpundarray-throughput.bench.js";
import pythonToGPU from "./interop/python-to-gpundarray-throughput.bench.js";
import pythonToCPUFortran from "./interop/python-to-cpundarray-fortran-throughput.bench.js";
import pythonToGPUStrided from "./interop/python-to-gpundarray-strided-throughput.bench.js";
import pythonCopyIntoGPUView from "./interop/python-copyinto-gpundarray-view-throughput.bench.js";
import pythonFromCPU from "./interop/python-from-cpundarray-throughput.bench.js";
import pythonFromGPU from "./interop/python-from-gpundarray-throughput.bench.js";
import scaling from "./scaling/scale-service-percentile-stats-latency.bench.js";
import gltf from "./gltf/accessors-read-interleaved-vec3-throughput.bench.js";
import pointcloud from "./objects/pointcloud-set-data-upload-throughput.bench.js";
import glyphfield from "./objects/glyphfield-set-cpu-data-upload-throughput.bench.js";
import nodelink from "./objects/nodelink-update-node-positions-upload-throughput.bench.js";
import splatfield from "./objects/splatfield-refresh-wasm-upload-throughput.bench.js";
import latticespace from "./objects/latticespace-set-data-upload-throughput.bench.js";
import sceneGetBounds from "./objects/scene-get-bounds-throughput.bench.js";
import renderMesh from "./render/renderer-mesh-render-frame.bench.js";
import renderPointCloud from "./render/renderer-pointcloud-render-frame.bench.js";
import renderGlyphField from "./render/renderer-glyphfield-render-frame.bench.js";
import renderNodeLink from "./render/renderer-nodelink-render-frame.bench.js";
import renderSplatField from "./render/renderer-splatfield-render-frame.bench.js";
import renderLatticeSpace from "./render/renderer-latticespace-render-frame.bench.js";
import renderManyMeshes from "./render/renderer-many-meshes-render-frame.bench.js";
import renderManyPointClouds from "./render/renderer-many-pointclouds-render-frame.bench.js";
import renderMixedMaterials from "./render/renderer-mixed-materials-render-frame.bench.js";
import renderFrustumCulling from "./render/renderer-frustum-culling-render-frame.bench.js";
import renderOcclusionCulling from "./render/renderer-occlusion-culling-render-frame.bench.js";
import renderDirectionalShadows from "./render/renderer-directional-shadows-render-frame.bench.js";
import renderTransparentMesh from "./render/renderer-transparent-mesh-render-frame.bench.js";
import renderTransmissionMesh from "./render/renderer-transmission-mesh-render-frame.bench.js";
import renderAntialias from "./render/renderer-antialias-render-frame.bench.js";
import renderDataMaterial from "./render/renderer-data-material-render-frame.bench.js";
import renderMixedScientificScene from "./render/renderer-mixed-scientific-scene-render-frame.bench.js";
import interact from "./interact/renderer-pointcloud-pick-latency.bench.js";

export const benchmarks = [
    math,
    mathF32,
    mathF64,
    transforms,
    computeSum,
    computeMin,
    computeArgmin,
    computeArgmax,
    computeScan,
    computeHistogram,
    computeCompactU32,
    computeCompactF32,
    computeSort,
    computeSortPairs,
    computeScaleExtract,
    computeScaleHistogram,
    computeScaleRemap,
    computeAddF32,
    computeDotF32,
    computeAxpyF32,
    computeMatmulF32,
    computeMatmulEncodedF32,
    computeMatmulU32,
    computeMatmulC64,
    computeLuFactorF32N,
    computeLuFactorC64N,
    computeLuSolveF32N,
    computeLuSolveC64N,
    computeLuFactorF32Batch,
    computeLuFactorC64Batch,
    computeLuSolveF32Batch,
    computeLuSolveC64Batch,
    storageBufferWrite,
    readbackRingRead,
    ndarray,
    ndarrayUpload,
    ndarrayReadback,
    computeDispatchBatch,
    computeCreatePipeline,
    ndarrayContiguousGPU,
    ndarrayContiguousCPU,
    ndarrayCastGPU,
    ndarrayCastCPU,
    ndarrayContiguousBroadcastCPU,
    ndarrayResizeGPU,
    ndarrayResizeCPU,
    ndarrayResizeCubicAntialiasGPU,
    ndarrayResizeCubicAntialiasCPU,
    ndarrayResizeTrilinearGPU,
    ndarrayResizeTrilinearCPU,
    ndarrayResizeTricubicGPU,
    ndarrayResizeTricubicCPU,
    ndarraySumCPU,
    ndarraySumGPU,
    ndarraySumOuterGPU,
    ndarrayVarCPU,
    ndarrayVarGPU,
    ndarrayMaxGPU,
    ndarrayNormalizeGPU,
    ndarrayNormalizeZScoreGPU,
    ndarrayNormalizeMinMaxGPU,
    ndarrayNormalizeZScoreCPU,
    ndarrayNormalizeMinMaxU16GPU,
    pointcloud,
    glyphfield,
    nodelink,
    splatfield,
    latticespace,
    sceneGetBounds,
    scaling,
    gltf,
    wasmTransfer,
    pythonToCPU,
    pythonToGPU,
    pythonToCPUFortran,
    pythonToGPUStrided,
    pythonCopyIntoGPUView,
    pythonFromCPU,
    pythonFromGPU,
    renderMesh,
    renderPointCloud,
    renderGlyphField,
    renderNodeLink,
    renderSplatField,
    renderLatticeSpace,
    renderManyMeshes,
    renderManyPointClouds,
    renderMixedMaterials,
    renderFrustumCulling,
    renderOcclusionCulling,
    renderDirectionalShadows,
    renderTransparentMesh,
    renderTransmissionMesh,
    renderAntialias,
    renderDataMaterial,
    renderMixedScientificScene,
    interact
];
