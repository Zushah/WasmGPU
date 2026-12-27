/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { assert, ceilDiv } from "../utils";
import { workgroupsFolded } from "../compute/workgroups";
import { Geometry } from "../graphics/geometry";
import { BlendMode, CullMode, Material, StandardMaterial } from "../graphics/material";
import { TransformStore } from "./transform";
import { Mesh, getMeshVertexBuffers, hasMeshMorphRuntime } from "../world/mesh";
import { PointCloud } from "../world/pointcloud";
import { GlyphField } from "../world/glyphfield";
import { NodeLink } from "../world/nodelink";
import { SplatField } from "../world/splatfield";
import { LatticeSpace } from "../world/latticespace";
import type { Skin } from "../graphics/animation";
import { animf, driver, mat4f, wasm } from "../wasm";
import type { WasmPtr } from "../wasm";
import pointCloudWGSL from "../../wgsl/world/pointcloud.wgsl";
import glyphFieldWGSL from "../../wgsl/world/glyphfield.wgsl";
import nodeLinkWGSL from "../../wgsl/world/nodelink.wgsl";
import splatFieldWGSL from "../../wgsl/world/splatfield.wgsl";
import splatFieldSortWGSL from "../../wgsl/world/splatfield-sort.wgsl";
import latticeSpaceWGSL from "../../wgsl/world/latticespace.wgsl";
import latticeSpaceSortWGSL from "../../wgsl/world/latticespace-sort.wgsl";
import scanBlockExclusiveU32WGSL from "../../wgsl/compute/scan-block-exclusive-u32.wgsl";
import scanAddBlockOffsetsU32WGSL from "../../wgsl/compute/scan-add-block-offsets-u32.wgsl";
import sortRadixFlagsU32WGSL from "../../wgsl/compute/sort-radix-flags-u32.wgsl";
import sortRadixScatterPairsU32WGSL from "../../wgsl/compute/sort-radix-scatter-pairs-u32.wgsl";
import type { RendererContext } from "./context";
import type { DrawItem, GlyphFieldDrawItem, LatticeSpaceDrawItem, LatticeSpaceSortScanLevel, LatticeSpaceSortState, NodeLinkDrawItem, PointCloudDrawItem, SortScanStep, SplatFieldDrawItem, SplatFieldSortScanLevel, SplatFieldSortState } from "./types";
import { allocModelMatrices, bindModelUniform, ensureInstanceBuffer, getObjectId, packModelMatrices } from "./resources";
import { bindSizedBuffer, ensureMaterialBindGroup, getBlendState, getCullMode, getOrCreatePipeline, getPremultipliedAlphaBlendState, materialSupportsInstancing } from "./materials";
import { createComputePipeline, createRenderPipeline, findComputePipeline, findRenderPipeline, getOrCreateShaderModule } from "./pipelines";

export const warmMeshDrawList = (ctx: RendererContext, items: DrawItem[]): void => {
    let lastMaterial: Material | null = null;
    let lastGeometry: Geometry | null = null;
    let lastVertexSourceId = -1;
    for (let i = 0; i < items.length; ) {
        const first = items[i];
        const material = first.material;
        const geometry = first.geometry;
        const vertexSourceId = first.vertexSourceId;
        let j = i + 1;
        while (j < items.length) {
            const it = items[j];
            if (it.pipeline !== first.pipeline) break;
            if (it.material !== material) break;
            if (it.vertexSourceId !== vertexSourceId) break;
            j++;
        }
        const runCount = j - i;
        const vertexSourceChanged = geometry !== lastGeometry || vertexSourceId !== lastVertexSourceId;
        if (vertexSourceChanged) {
            geometry.upload(ctx.device);
            getMeshVertexBuffers(first.mesh, ctx.device, ctx.queue);
            lastGeometry = geometry;
            lastVertexSourceId = vertexSourceId;
        } else if (hasMeshMorphRuntime(first.mesh)) getMeshVertexBuffers(first.mesh, ctx.device, ctx.queue);
        if (material !== lastMaterial) {
            ensureMaterialBindGroup(ctx, material);
            lastMaterial = material;
        }
        const canInstance = runCount > 1 && !first.skinned && !hasMeshMorphRuntime(first.mesh) && materialSupportsInstancing(ctx, material) && items === ctx.opaqueDrawList;
        if (canInstance) {
            getOrCreatePipeline(ctx, material, true, false, false, first.mirrored, false, first.receiveShadow);
            warmInstancedRunResources(ctx, items, i, runCount);
        } else if (first.skinned) {
            for (let k = i; k < j; k++) {
                const skin = items[k].mesh.skin;
                if (skin) warmSkinResources(ctx, skin);
            }
        }
        i = j;
    }
};

export const requestMeshPipelines = (ctx: RendererContext): void => {
    const items = ctx.opaqueDrawList;
    for (let i = 0; i < items.length; ) {
        const first = items[i];
        let j = i + 1;
        while (j < items.length && items[j].pipeline === first.pipeline && items[j].material === first.material && items[j].vertexSourceId === first.vertexSourceId) j++;
        if (j - i > 1 && !first.skinned && !hasMeshMorphRuntime(first.mesh) && materialSupportsInstancing(ctx, first.material)) getOrCreatePipeline(ctx, first.material, true, false, false, first.mirrored, false, first.receiveShadow);
        i = j;
    }
};

const SKIPPED_JOINT = 0xffffffff;

export const getSkinJointIndicesPtr = (ctx: RendererContext, skin: Skin): WasmPtr => {
    const { joints, jointCount } = skin;
    if (!joints.some((joint) => joint.disposed)) return skin.jointIndicesPtr;
    const ptr = ctx.scratch.alloc(jointCount * 4, 4);
    const indices = wasm.u32view(ptr, jointCount);
    for (let i = 0; i < jointCount; i++) indices[i] = joints[i].disposed ? SKIPPED_JOINT : joints[i].index;
    return ptr;
};

export const warmSkinResources = (ctx: RendererContext, skin: Mesh["skin"]): void => {
    if (!skin) return;
    if (ctx.framePreparedSkins.has(skin)) return;
    skin.ensureGpuResources(ctx.device, ctx.skinBindGroupLayout);
    const jointCount = skin.jointCount | 0;
    const jointMatPtr = ctx.scratch.allocF32(jointCount * 16);
    animf.computeJointMatricesTo(jointMatPtr, skin.skin.jointIndicesPtr, jointCount, skin.skin.invBindPtr, TransformStore.global().worldPtr as WasmPtr, skin.meshWorldMatrixPtr);
    const bytes = driver.bytes();
    ctx.queue.writeBuffer(skin.boneBuffer!, 0, bytes, jointMatPtr, jointCount * 64);
    ctx.framePreparedSkins.add(skin);
    ctx.frameSkinPreparationCount++;
};

export const warmInstancedRunResources = (ctx: RendererContext, items: DrawItem[], start: number, count: number): void => {
    const batch = allocModelMatrices(ctx, count);
    for (let i = 0; i < count; i++) batch.ptrs[i] = items[start + i].mesh.transform.worldMatrixPtr >>> 0;
    const outPtr = packModelMatrices(batch, count);
    const outBytes = count * ctx.INSTANCE_STRIDE_BYTES;
    const dstOffset = ctx.instanceBufferOffset;
    const dstEnd = dstOffset + outBytes;
    ensureInstanceBuffer(ctx, dstEnd);
    const bytes = driver.bytes();
    ctx.queue.writeBuffer(ctx.instanceBuffer!, dstOffset, bytes, outPtr, outBytes);
    ctx.instanceBufferOffset = dstEnd;
    ctx.instanceRunCache.length = 0;
};

export const warmPointCloudDrawList = (ctx: RendererContext, items: PointCloudDrawItem[]): void => {
    for (const item of items) {
        const cloud = item.cloud;
        if (!cloud.visible) continue;
        if (cloud.pointCount <= 0) continue;
        ensurePointCloudBindGroup(ctx, cloud);
    }
};

export const warmSplatFieldDrawList = (ctx: RendererContext, items: SplatFieldDrawItem[]): void => {
    for (const item of items) {
        const field = item.field;
        if (!field.visible) continue;
        if (field.splatCount <= 0) continue;
        ensureSplatFieldBindGroup(ctx, field);
    }
};

export const warmGlyphFieldDrawList = (ctx: RendererContext, items: GlyphFieldDrawItem[]): void => {
    for (const item of items) {
        const field = item.field;
        if (!field.visible) continue;
        if (field.instanceCount <= 0) continue;
        item.geometry.upload(ctx.device);
        ensureGlyphFieldBindGroup(ctx, field);
    }
};

export const warmNodeLinkDrawList = (ctx: RendererContext, items: NodeLinkDrawItem[]): void => {
    for (const item of items) {
        ensureNodeLinkBindGroup(ctx, item.link);
        if (item.geometry) item.geometry.upload(ctx.device);
    }
};

export const warmLatticeSpaceDrawList = (ctx: RendererContext, items: LatticeSpaceDrawItem[]): void => {
    for (const item of items) {
        if (!item.space.visible || item.space.drawCellCount <= 0) continue;
        ensureLatticeSpaceBindGroup(ctx, item.space);
    }
};

export const executeDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder, items: DrawItem[]): void => {
    let lastPipeline: GPURenderPipeline | null = null;
    let lastMaterial: Material | null = null;
    let lastGeometry: Geometry | null = null;
    let lastVertexSourceId = -1;
    for (let i = 0; i < items.length; ) {
        const first = items[i];
        const pipeline = first.pipeline;
        const material = first.material;
        const geometry = first.geometry;
        const vertexSourceId = first.vertexSourceId;
        let j = i + 1;
        while (j < items.length) {
            const it = items[j];
            if (it.pipeline !== pipeline) break;
            if (it.material !== material) break;
            if (it.vertexSourceId !== vertexSourceId) break;
            j++;
        }
        const runCount = j - i;
        const vertexSourceChanged = pipeline !== lastPipeline || geometry !== lastGeometry || vertexSourceId !== lastVertexSourceId;
        if (vertexSourceChanged) geometry.upload(ctx.device);
        if (material !== lastMaterial) ensureMaterialBindGroup(ctx, material);
        if (pipeline !== lastPipeline) { pass.setPipeline(pipeline); lastPipeline = pipeline; }
        if (material !== lastMaterial) { pass.setBindGroup(1, material.bindGroup!); lastMaterial = material; }
        if (vertexSourceChanged) {
            const buffers = getMeshVertexBuffers(first.mesh, ctx.device, ctx.queue);
            pass.setVertexBuffer(0, buffers.positionBuffer);
            pass.setVertexBuffer(1, buffers.normalBuffer);
            pass.setVertexBuffer(2, geometry.uvBuffer);
            pass.setVertexBuffer(3, geometry.uv1Buffer);
            const standardMaterial = material instanceof StandardMaterial;
            if (standardMaterial) {
                pass.setVertexBuffer(4, geometry.tangentBuffer);
                pass.setVertexBuffer(5, buffers.colorBuffer);
            } else pass.setVertexBuffer(4, buffers.colorBuffer);
            if (first.skinned) pass.setVertexBuffer(standardMaterial ? 6 : 5, geometry.skinInfluenceBuffer!);
            if (geometry.isIndexed) pass.setIndexBuffer(geometry.indexBuffer!, "uint32");
            lastGeometry = geometry;
            lastVertexSourceId = vertexSourceId;
        } else if (hasMeshMorphRuntime(first.mesh)) getMeshVertexBuffers(first.mesh, ctx.device, ctx.queue);
        const canInstance = runCount > 1 && !first.skinned && !hasMeshMorphRuntime(first.mesh) && materialSupportsInstancing(ctx, material) && items === ctx.opaqueDrawList;
        if (canInstance) {
            const instancedPipeline = getOrCreatePipeline(ctx, material, true, false, false, first.mirrored, false, first.receiveShadow);
            if (instancedPipeline !== lastPipeline) {
                pass.setPipeline(instancedPipeline);
                lastPipeline = instancedPipeline;
            }
            drawInstancedRun(ctx, pass, geometry, material, items, i, runCount);
        } else {
            for (let k = i; k < j; k++) {
                const mesh = items[k].mesh;
                const skin = first.skinned ? mesh.skin : null;
                if (skin) {
                    warmSkinResources(ctx, skin);
                    pass.setBindGroup(2, skin.bindGroup!);
                }
                if (first.receiveShadow) ctx.shadowRenderer.bindReceiver(pass, first.skinned);
                bindModelUniform(ctx, pass, mesh.transform.worldMatrixPtr as WasmPtr);
                if (geometry.isIndexed) pass.drawIndexed(geometry.indexCount);
                else pass.draw(geometry.vertexCount);
            }
        }
        i = j;
    }
    if (items === ctx.opaqueDrawList && ctx.instanceRunCache.length > ctx.instanceRunCacheIndex) ctx.instanceRunCache.length = ctx.instanceRunCacheIndex;
};

export const executePointCloudDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder, items: PointCloudDrawItem[]): void => {
    if (items.length === 0) return;
    let lastPipeline: GPURenderPipeline | null = null;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const cloud = item.cloud;
        if (!cloud.visible) continue;
        if (cloud.pointCount <= 0) continue;
        ensurePointCloudBindGroup(ctx, cloud);
        if (!cloud.bindGroup) continue;
        if (item.pipeline !== lastPipeline) {
            pass.setPipeline(item.pipeline);
            lastPipeline = item.pipeline;
        }
        bindModelUniform(ctx, pass, cloud.transform.worldMatrixPtr as WasmPtr);
        pass.setBindGroup(1, cloud.bindGroup);
        pass.draw(6, cloud.pointCount);
    }
};

export const executeSplatFieldDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder, items: SplatFieldDrawItem[]): void => {
    if (items.length === 0) return;
    let lastPipeline: GPURenderPipeline | null = null;
    let lastField: SplatField | null = null;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const field = item.field;
        if (!field.visible) continue;
        if (field.splatCount <= 0) continue;
        ensureSplatFieldBindGroup(ctx, field);
        if (!field.bindGroup) continue;
        if (item.pipeline !== lastPipeline) {
            pass.setPipeline(item.pipeline);
            lastPipeline = item.pipeline;
            lastField = null;
        }
        if (field !== lastField) {
            pass.setBindGroup(1, field.bindGroup);
            lastField = field;
        }
        bindModelUniform(ctx, pass, field.transform.worldMatrixPtr as WasmPtr);
        pass.draw(6, field.splatCount);
    }
};

export const executeLatticeSpaceDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder, items: LatticeSpaceDrawItem[]): void => {
    if (items.length === 0) return;
    let lastPipeline: GPURenderPipeline | null = null;
    for (const item of items) {
        const space = item.space;
        if (!space.visible || space.drawCellCount <= 0) continue;
        ensureLatticeSpaceBindGroup(ctx, space);
        if (!space.bindGroup) continue;
        if (item.pipeline !== lastPipeline) { pass.setPipeline(item.pipeline); lastPipeline = item.pipeline; }
        bindModelUniform(ctx, pass, space.transform.worldMatrixPtr as WasmPtr);
        pass.setBindGroup(1, space.bindGroup);
        if (space.dimensionCount === 2) pass.draw(6);
        else pass.draw(36, space.drawCellCount);
    }
};

export const executeGlyphFieldDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder, list: GlyphFieldDrawItem[]): void => {
    if (list.length === 0) return;
    let lastPipeline: GPURenderPipeline | null = null;
    let lastGeometry: Geometry | null = null;
    let lastField: GlyphField | null = null;
    for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const field = item.field;
        const geometry = item.geometry;
        if (!field.visible) continue;
        if (field.instanceCount <= 0) continue;
        ensureGlyphFieldBindGroup(ctx, field);
        if (!field.bindGroup) continue;
        if (item.pipeline !== lastPipeline) {
            pass.setPipeline(item.pipeline);
            lastPipeline = item.pipeline;
            lastGeometry = null;
            lastField = null;
        }
        if (geometry !== lastGeometry) {
            geometry.upload(ctx.device);
            pass.setVertexBuffer(0, geometry.positionBuffer);
            pass.setVertexBuffer(1, geometry.normalBuffer);
            if (geometry.isIndexed) pass.setIndexBuffer(geometry.indexBuffer!, "uint32");
            lastGeometry = geometry;
        }
        if (field !== lastField) {
            pass.setBindGroup(1, field.bindGroup);
            lastField = field;
        }
        bindModelUniform(ctx, pass, field.transform.worldMatrixPtr as WasmPtr);
        if (geometry.isIndexed) pass.drawIndexed(geometry.indexCount, field.instanceCount);
        else pass.draw(geometry.vertexCount, field.instanceCount);
    }
};

export const executeNodeLinkDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder, list: NodeLinkDrawItem[]): void => {
    if (list.length === 0) return;
    let lastPipeline: GPURenderPipeline | null = null;
    let lastGeometry: Geometry | null = null;
    let lastLink: NodeLink | null = null;
    for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const link = item.link;
        ensureNodeLinkBindGroup(ctx, link);
        if (!link.bindGroup) continue;
        if (item.pipeline !== lastPipeline) {
            pass.setPipeline(item.pipeline);
            lastPipeline = item.pipeline;
            lastGeometry = null;
            lastLink = null;
        }
        if (item.geometry && item.geometry !== lastGeometry) {
            item.geometry.upload(ctx.device);
            pass.setVertexBuffer(0, item.geometry.positionBuffer);
            pass.setVertexBuffer(1, item.geometry.normalBuffer);
            if (item.geometry.isIndexed) pass.setIndexBuffer(item.geometry.indexBuffer!, "uint32");
            lastGeometry = item.geometry;
        }
        if (link !== lastLink) {
            pass.setBindGroup(1, link.bindGroup);
            lastLink = link;
        }
        bindModelUniform(ctx, pass, link.transform.worldMatrixPtr as WasmPtr);
        if (item.passKind === "node-points") {
            pass.draw(6, link.nodeCount);
        } else if (item.passKind === "edge-lines") {
            pass.draw(2, link.edgeCount);
        } else if (item.passKind === "node-solid") {
            if (!item.geometry) continue;
            if (item.geometry.isIndexed) pass.drawIndexed(item.geometry.indexCount, link.nodeCount);
            else pass.draw(item.geometry.vertexCount, link.nodeCount);
        } else {
            if (!item.geometry) continue;
            if (item.geometry.isIndexed) pass.drawIndexed(item.geometry.indexCount, link.edgeCount);
            else pass.draw(item.geometry.vertexCount, link.edgeCount);
        }
    }
};

export const drawInstancedRun = (ctx: RendererContext, pass: GPURenderPassEncoder, geometry: Geometry, material: Material, items: DrawItem[], start: number, count: number): void => {
    const outBytes = count * ctx.INSTANCE_STRIDE_BYTES;
    const dstOffset = ctx.instanceBufferOffset;
    const dstEnd = dstOffset + outBytes;
    ensureInstanceBuffer(ctx, dstEnd);
    const cacheIndex = ctx.instanceRunCacheIndex++;
    let cache = ctx.instanceRunCache[cacheIndex];
    const store = TransformStore.global();
    let reusable = !!cache && cache.generation === ctx.instanceBufferGeneration && cache.offset === dstOffset && cache.count === count;
    if (reusable) {
        const world = store.u32();
        for (let i = 0; i < count && reusable; i++) {
            const mesh = items[start + i].mesh;
            if (cache.meshes[i] !== mesh) { reusable = false; break; }
            const base = mesh.transform.worldMatrixPtr >>> 2;
            const snapshotBase = i * 16;
            for (let j = 0; j < 16; j++) if (cache.matrices[snapshotBase + j] !== world[base + j]) { reusable = false; break; }
        }
    }
    if (!reusable) {
        const batch = allocModelMatrices(ctx, count);
        const world = store.u32();
        if (!cache || cache.count !== count) {
            ctx.instanceRunCache.length = cacheIndex;
            cache = { generation: ctx.instanceBufferGeneration, offset: dstOffset, count, meshes: new Array<Mesh>(count), matrices: new Uint32Array(count * 16) };
            ctx.instanceRunCache[cacheIndex] = cache;
        }
        cache.generation = ctx.instanceBufferGeneration;
        cache.offset = dstOffset;
        cache.count = count;
        for (let i = 0; i < count; i++) {
            const mesh = items[start + i].mesh;
            const ptr = mesh.transform.worldMatrixPtr;
            batch.ptrs[i] = ptr >>> 0;
            cache.meshes[i] = mesh;
            cache.matrices.set(world.subarray(ptr >>> 2, (ptr >>> 2) + 16), i * 16);
        }
        const outPtr = packModelMatrices(batch, count);
        ctx.queue.writeBuffer(ctx.instanceBuffer!, dstOffset, driver.bytes(), outPtr, outBytes);
        ctx.instanceRunUploadCount++;
    }
    pass.setBindGroup(0, ctx.modelUniformBindGroup!, [0]);
    if (items[start].receiveShadow) ctx.shadowRenderer.bindReceiver(pass, false);
    if (material instanceof StandardMaterial) {
        pass.setVertexBuffer(4, geometry.tangentBuffer);
        pass.setVertexBuffer(5, geometry.colorBuffer);
        pass.setVertexBuffer(6, ctx.instanceBuffer!, dstOffset, outBytes);
    } else {
        pass.setVertexBuffer(4, geometry.colorBuffer);
        pass.setVertexBuffer(5, ctx.instanceBuffer!, dstOffset, outBytes);
    }
    if (geometry.isIndexed) pass.drawIndexed(geometry.indexCount, count);
    else pass.draw(geometry.vertexCount, count);
    ctx.instanceBufferOffset = dstEnd;
};

const SORT_DIGIT_BITS = 4;
const SORT_RADIX = 1 << SORT_DIGIT_BITS;
const SORT_PASSES = 32 / SORT_DIGIT_BITS;
const SORT_SHIFT_STRIDE = 256;

const getSortShiftBuffer = (ctx: RendererContext): GPUBuffer => {
    if (ctx.sortShiftBuffer) return ctx.sortShiftBuffer;
    const buffer = ctx.device.createBuffer({ label: "RadixSort.shifts", size: SORT_PASSES * SORT_SHIFT_STRIDE, usage: GPUBufferUsage.UNIFORM, mappedAtCreation: true });
    const words = new Uint32Array(buffer.getMappedRange());
    for (let pass = 0; pass < SORT_PASSES; pass++) words[(pass * SORT_SHIFT_STRIDE) >>> 2] = pass * SORT_DIGIT_BITS;
    buffer.unmap();
    ctx.sortShiftBuffer = buffer;
    return buffer;
};

const sortShiftOffsets: number[][] = Array.from({ length: SORT_PASSES }, (_, pass) => [pass * SORT_SHIFT_STRIDE]);

const sortScanKey = (ctx: RendererContext, levels: Array<SplatFieldSortScanLevel | LatticeSpaceSortScanLevel>, blocks: number): string => {
    let key = "";
    for (let level = 1, count = blocks; count > 1; level++) {
        count = ceilDiv(count, 1024);
        key += `:${getObjectId(ctx, levels[level].blockSums!)}:${getObjectId(ctx, levels[level].blockOffsets!)}`;
    }
    return key;
};

const encodeSortScanSteps = (pass: GPUComputePassEncoder, steps: SortScanStep[]): void => {
    for (const step of steps) {
        pass.setPipeline(step.pipeline);
        pass.setBindGroup(0, step.bindGroup);
        pass.dispatchWorkgroups(...step.workgroups);
    }
};

const assertSortBinding = (ctx: RendererContext, label: string, count: number, bytes: number): void => {
    const limit = ctx.device.limits.maxStorageBufferBindingSize;
    assert(bytes <= limit, `${label}: sorting ${count} elements needs a ${bytes}-byte binding, which exceeds device.limits.maxStorageBufferBindingSize (${limit}); request larger maxStorageBufferBindingSize and maxBufferSize limits through the renderer's device descriptor`);
};

const clampSortCapacity = (ctx: RendererContext, label: string, count: number, capacity: number): number => {
    const limit = ctx.device.limits.maxBufferSize;
    assert(count * 4 <= limit, `${label}: sorting ${count} elements needs a ${count * 4}-byte buffer, which exceeds device.limits.maxBufferSize (${limit}); request larger maxStorageBufferBindingSize and maxBufferSize limits through the renderer's device descriptor`);
    return Math.max(count, Math.min(capacity, Math.floor(limit / 4)));
};

export const getOrCreateSplatFieldSortState = (ctx: RendererContext, field: SplatField): SplatFieldSortState => {
    let state = ctx.splatFieldSortStates.get(field);
    if (!state) { state = { sortedIndexBuffer: null, sortedIndexCapacity: 0, transformBuffer: null, lastMvp: new Float32Array(16), lastRevision: -1, lastCount: -1, valid: false, sortCount: 0, radixBindGroupKey: null, radixBindGroups: [], scanSteps: [], elementWorkgroups: [0, 1, 1], blockWorkgroups: [0, 1, 1] }; ctx.splatFieldSortStates.set(field, state); }
    if (!state.transformBuffer) state.transformBuffer = ctx.device.createBuffer({ size: 16 * 4, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    if (field.splatCount > state.sortedIndexCapacity) {
        state.sortedIndexBuffer?.destroy();
        let cap = Math.max(1, state.sortedIndexCapacity || 256);
        while (cap < field.splatCount) cap *= 2;
        assertSortBinding(ctx, "SplatField", field.splatCount, field.splatCount * 4);
        cap = clampSortCapacity(ctx, "SplatField", field.splatCount, Math.min(cap, Math.floor(ctx.device.limits.maxStorageBufferBindingSize / 4)));
        state.sortedIndexCapacity = cap;
        state.sortedIndexBuffer = ctx.device.createBuffer({ size: cap * 4, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC });
        state.valid = false;
        state.radixBindGroupKey = null;
        field.bindGroupKey = null;
    }
    return state;
};

export const destroySplatFieldSortState = (_ctx: RendererContext, field: SplatField, state: SplatFieldSortState): void => {
    state.sortedIndexBuffer?.destroy();
    state.transformBuffer?.destroy();
    field.bindGroup = null;
    field.bindGroupKey = null;
};

export const ensureSplatSortCapacity = (ctx: RendererContext, count: number): void => {
    if (count <= ctx.splatSortCapacity) return;
    let cap = Math.max(1, ctx.splatSortCapacity || 256);
    while (cap < count) cap *= 2;
    cap = clampSortCapacity(ctx, "SplatField", count, cap);
    const keyUsage = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST;
    const indexUsage = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST;
    ctx.splatSortKeyA?.destroy();
    ctx.splatSortKeyB?.destroy();
    ctx.splatSortIndexA?.destroy();
    ctx.splatSortIndexB?.destroy();
    ctx.splatSortPrefix?.destroy();
    ctx.splatSortCapacity = cap;
    ctx.splatSortKeyA = ctx.device.createBuffer({ size: cap * 4, usage: keyUsage });
    ctx.splatSortKeyB = ctx.device.createBuffer({ size: cap * 4, usage: keyUsage });
    ctx.splatSortIndexA = ctx.device.createBuffer({ size: cap * 4, usage: indexUsage });
    ctx.splatSortIndexB = ctx.device.createBuffer({ size: cap * 4, usage: indexUsage });
    ctx.splatSortPrefix = ctx.device.createBuffer({ size: cap * 4, usage: GPUBufferUsage.STORAGE });
};

export const ensureSplatSortScanLevel = (ctx: RendererContext, level: number, count: number): SplatFieldSortScanLevel => {
    while (ctx.splatSortScanLevels.length <= level) ctx.splatSortScanLevels.push({ blockSums: null, blockSumsCapacity: 0, blockOffsets: null, blockOffsetsCapacity: 0 });
    const scanLevel = ctx.splatSortScanLevels[level];
    if (count > scanLevel.blockSumsCapacity) {
        scanLevel.blockSums?.destroy();
        let cap = Math.max(1, scanLevel.blockSumsCapacity || 1);
        while (cap < count) cap *= 2;
        cap = clampSortCapacity(ctx, "SplatField", count, cap);
        scanLevel.blockSumsCapacity = cap;
        scanLevel.blockSums = ctx.device.createBuffer({ size: cap * 4, usage: GPUBufferUsage.STORAGE });
    }
    if (count > scanLevel.blockOffsetsCapacity) {
        scanLevel.blockOffsets?.destroy();
        let cap = Math.max(1, scanLevel.blockOffsetsCapacity || 1);
        while (cap < count) cap *= 2;
        cap = clampSortCapacity(ctx, "SplatField", count, cap);
        scanLevel.blockOffsetsCapacity = cap;
        scanLevel.blockOffsets = ctx.device.createBuffer({ size: cap * 4, usage: GPUBufferUsage.STORAGE });
    }
    return scanLevel;
};

export const ensureSplatSortFrameCapacity = (ctx: RendererContext, count: number): void => {
    if (count <= 0) return;
    ensureSplatSortCapacity(ctx, count);
    let entries = SORT_RADIX * ceilDiv(count, 1024);
    ensureSplatSortScanLevel(ctx, 0, entries);
    for (let level = 1; entries > 1; level++) {
        entries = ceilDiv(entries, 1024);
        ensureSplatSortScanLevel(ctx, level, entries);
    }
};

export const getSplatFieldBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.splatFieldBindGroupLayout) return ctx.splatFieldBindGroupLayout;
    ctx.splatFieldBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } },
            { binding: 2, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } },
            { binding: 3, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 4, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } },
            { binding: 5, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "uniform", minBindingSize: 16 } },
            { binding: 6, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } }
        ]
    });
    return ctx.splatFieldBindGroupLayout;
};

export const getOrCreateSplatFieldPipeline = (ctx: RendererContext): GPURenderPipeline => {
    const key = `splatfield:${ctx.format}`;
    const cached = findRenderPipeline(ctx, key);
    if (cached) return cached;
    const shaderModule = getOrCreateShaderModule(ctx, splatFieldWGSL);
    return createRenderPipeline(ctx, key, {
        label: key,
        layout: ctx.device.createPipelineLayout({
            bindGroupLayouts: [ctx.globalBindGroupLayout, getSplatFieldBindGroupLayout(ctx)]
        }),
        vertex: { module: shaderModule, entryPoint: "vs_main", buffers: [] },
        fragment: {
            module: shaderModule,
            entryPoint: "fs_main",
            targets: [{
                format: ctx.format,
                blend: getPremultipliedAlphaBlendState(ctx)
            }]
        },
        primitive: {
            topology: "triangle-list",
            cullMode: "none"
        },
        depthStencil: {
            format: "depth24plus",
            depthWriteEnabled: false,
            depthCompare: "less"
        }
    });
};

export const getSplatFieldBindGroupKey = (ctx: RendererContext, field: SplatField, state: SplatFieldSortState): string => {
    const centerOpacity = field.centerOpacityBuffer;
    const rotation = field.rotationBuffer;
    const scale = field.scaleBuffer;
    const color = field.colorBuffer;
    const uniform = field.uniformBuffer;
    const sorted = state.sortedIndexBuffer;
    const sh = field.shBuffer;
    return `splatfield:${centerOpacity ? getObjectId(ctx, centerOpacity) : 0}:${rotation ? getObjectId(ctx, rotation) : 0}:${scale ? getObjectId(ctx, scale) : 0}:${color ? getObjectId(ctx, color) : 0}:${sorted ? getObjectId(ctx, sorted) : 0}:${uniform ? getObjectId(ctx, uniform) : 0}:${sh ? getObjectId(ctx, sh) : 0}`;
};

export const ensureSplatFieldBindGroup = (ctx: RendererContext, field: SplatField): void => {
    field.upload(ctx.device, ctx.queue);
    if (!field.centerOpacityBuffer || !field.rotationBuffer || !field.scaleBuffer || !field.colorBuffer) return;
    if (field.splatCount <= 0) return;
    const state = getOrCreateSplatFieldSortState(ctx, field);
    if (!state.sortedIndexBuffer) return;
    if (!field.uniformBuffer) {
        field.uniformBuffer = ctx.device.createBuffer({
            size: field.getUniformBufferSize(),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        field.bindGroupKey = null;
    }
    if (field.dirtyUniforms) {
        const data = field.getUniformData();
        ctx.queue.writeBuffer(field.uniformBuffer, 0, data.buffer, data.byteOffset, data.byteLength);
        field.markUniformsClean();
    }
    if (!ctx.splatFieldDummySHBuffer) ctx.splatFieldDummySHBuffer = ctx.device.createBuffer({ size: 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
    const key = getSplatFieldBindGroupKey(ctx, field, state);
    if (field.bindGroup && field.bindGroupKey === key) return;
    field.bindGroup = ctx.device.createBindGroup({
        layout: getSplatFieldBindGroupLayout(ctx),
        entries: [
            { binding: 0, resource: { buffer: field.centerOpacityBuffer } },
            { binding: 1, resource: { buffer: field.rotationBuffer } },
            { binding: 2, resource: { buffer: field.scaleBuffer } },
            { binding: 3, resource: { buffer: field.colorBuffer } },
            { binding: 4, resource: { buffer: state.sortedIndexBuffer } },
            { binding: 5, resource: { buffer: field.uniformBuffer } },
            { binding: 6, resource: { buffer: field.shBuffer ?? ctx.splatFieldDummySHBuffer } }
        ]
    });
    field.bindGroupKey = key;
};

export const getSplatSortKeygenBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.splatSortKeygenBindGroupLayout) return ctx.splatSortKeygenBindGroupLayout;
    ctx.splatSortKeygenBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "uniform", minBindingSize: 64 } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } }
        ]
    });
    return ctx.splatSortKeygenBindGroupLayout;
};

export const getSplatSortFlagsBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.splatSortFlagsBindGroupLayout) return ctx.splatSortFlagsBindGroupLayout;
    ctx.splatSortFlagsBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "uniform", hasDynamicOffset: true, minBindingSize: 4 } }
        ]
    });
    return ctx.splatSortFlagsBindGroupLayout;
};

export const getSplatSortScanBlockBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.splatSortScanBlockBindGroupLayout) return ctx.splatSortScanBlockBindGroupLayout;
    ctx.splatSortScanBlockBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } }
        ]
    });
    return ctx.splatSortScanBlockBindGroupLayout;
};

export const getSplatSortScanAddBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.splatSortScanAddBindGroupLayout) return ctx.splatSortScanAddBindGroupLayout;
    ctx.splatSortScanAddBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } }
        ]
    });
    return ctx.splatSortScanAddBindGroupLayout;
};

export const getSplatSortScatterBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.splatSortScatterBindGroupLayout) return ctx.splatSortScatterBindGroupLayout;
    ctx.splatSortScatterBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 4, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 5, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } }
        ]
    });
    return ctx.splatSortScatterBindGroupLayout;
};

export const getOrCreateSplatSortKeygenPipeline = (ctx: RendererContext): GPUComputePipeline => {
    const key = "splat:sort:keygen";
    const cached = findComputePipeline(ctx, key);
    if (cached) return cached;
    return createComputePipeline(ctx, key, {
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [getSplatSortKeygenBindGroupLayout(ctx)] }),
        compute: {
            module: getOrCreateShaderModule(ctx, splatFieldSortWGSL),
            entryPoint: "main"
        }
    });
};

export const getOrCreateSplatSortFlagsPipeline = (ctx: RendererContext): GPUComputePipeline => {
    const key = "splat:sort:flags";
    const cached = findComputePipeline(ctx, key);
    if (cached) return cached;
    return createComputePipeline(ctx, key, {
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [getSplatSortFlagsBindGroupLayout(ctx)] }),
        compute: {
            module: getOrCreateShaderModule(ctx, sortRadixFlagsU32WGSL),
            entryPoint: "main"
        }
    });
};

export const getOrCreateSplatSortScanBlockPipeline = (ctx: RendererContext): GPUComputePipeline => {
    const key = "splat:sort:scan:blockExclusiveU32";
    const cached = findComputePipeline(ctx, key);
    if (cached) return cached;
    return createComputePipeline(ctx, key, {
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [getSplatSortScanBlockBindGroupLayout(ctx)] }),
        compute: {
            module: getOrCreateShaderModule(ctx, scanBlockExclusiveU32WGSL),
            entryPoint: "main"
        }
    });
};

export const getOrCreateSplatSortScanAddPipeline = (ctx: RendererContext): GPUComputePipeline => {
    const key = "splat:sort:scan:addOffsetsU32";
    const cached = findComputePipeline(ctx, key);
    if (cached) return cached;
    return createComputePipeline(ctx, key, {
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [getSplatSortScanAddBindGroupLayout(ctx)] }),
        compute: {
            module: getOrCreateShaderModule(ctx, scanAddBlockOffsetsU32WGSL),
            entryPoint: "main"
        }
    });
};

export const getOrCreateSplatSortScatterPipeline = (ctx: RendererContext, shift: number): GPUComputePipeline => {
    const key = `splat:sort:scatter:${shift | 0}`;
    const cached = findComputePipeline(ctx, key);
    if (cached) return cached;
    return createComputePipeline(ctx, key, {
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [getSplatSortScatterBindGroupLayout(ctx)] }),
        compute: {
            module: getOrCreateShaderModule(ctx, sortRadixScatterPairsU32WGSL),
            entryPoint: "main",
            constants: { SHIFT: shift | 0 }
        }
    });
};

export const requestSplatSortPipelines = (ctx: RendererContext): void => {
    if (ctx.transparentSplatFieldDrawList.length === 0) return;
    getOrCreateSplatSortKeygenPipeline(ctx);
    getOrCreateSplatSortFlagsPipeline(ctx);
    getOrCreateSplatSortScanBlockPipeline(ctx);
    getOrCreateSplatSortScanAddPipeline(ctx);
    for (let pass = 0; pass < SORT_PASSES; pass++) getOrCreateSplatSortScatterPipeline(ctx, pass * SORT_DIGIT_BITS);
};

export const buildSplatSortScanSteps = (ctx: RendererContext, input: GPUBuffer, count: number, out: GPUBuffer, level: number, steps: SortScanStep[]): void => {
    const numBlocks = ceilDiv(count, 1024);
    const scanLevel = ensureSplatSortScanLevel(ctx, level, numBlocks);
    const max = ctx.device.limits.maxComputeWorkgroupsPerDimension;
    steps.push({ pipeline: getOrCreateSplatSortScanBlockPipeline(ctx), workgroups: workgroupsFolded(count, 1024, max), bindGroup: ctx.device.createBindGroup({ layout: getSplatSortScanBlockBindGroupLayout(ctx), entries: [
        { binding: 0, resource: bindSizedBuffer(ctx, input, count * 4) },
        { binding: 1, resource: bindSizedBuffer(ctx, out, count * 4) },
        { binding: 2, resource: bindSizedBuffer(ctx, scanLevel.blockSums!, numBlocks * 4) }
    ] }) });
    if (numBlocks <= 1) return;
    buildSplatSortScanSteps(ctx, scanLevel.blockSums!, numBlocks, scanLevel.blockOffsets!, level + 1, steps);
    steps.push({ pipeline: getOrCreateSplatSortScanAddPipeline(ctx), workgroups: workgroupsFolded(count, 256, max), bindGroup: ctx.device.createBindGroup({ layout: getSplatSortScanAddBindGroupLayout(ctx), entries: [
        { binding: 0, resource: bindSizedBuffer(ctx, out, count * 4) },
        { binding: 1, resource: bindSizedBuffer(ctx, scanLevel.blockOffsets!, numBlocks * 4) }
    ] }) });
};

export const encodeSplatFieldSort = (ctx: RendererContext, pass: GPUComputePassEncoder, field: SplatField, state: SplatFieldSortState): GPUBuffer | null => {
    if (!field.centerOpacityBuffer) return null;
    if (!state.transformBuffer || !state.sortedIndexBuffer) return null;
    const count = field.splatCount | 0;
    if (count <= 0) return null;
    ensureSplatSortCapacity(ctx, count);
    const mvpPtr = ctx.scratch.allocF32(16);
    mat4f.mul(mvpPtr, ctx.cameraUniformStagingPtr, field.transform.worldMatrixPtr as WasmPtr);
    ctx.queue.writeBuffer(state.transformBuffer, 0, driver.bytes(), mvpPtr, 16 * 4);
    const digits = SORT_RADIX * ceilDiv(count, 1024);
    const scan = ensureSplatSortScanLevel(ctx, 0, digits);
    const bindGroupKey = [count, field.centerOpacityBuffer, state.transformBuffer, ctx.splatSortKeyA, ctx.splatSortKeyB, ctx.splatSortIndexA, ctx.splatSortIndexB, ctx.splatSortPrefix, scan.blockSums, scan.blockOffsets].map((value) => typeof value === "number" ? value : getObjectId(ctx, value!)).join(":") + sortScanKey(ctx, ctx.splatSortScanLevels, digits);
    if (state.radixBindGroupKey !== bindGroupKey) {
        const flags = (keys: GPUBuffer): GPUBindGroup => ctx.device.createBindGroup({ layout: getSplatSortFlagsBindGroupLayout(ctx), entries: [
            { binding: 0, resource: bindSizedBuffer(ctx, keys, count * 4) },
            { binding: 1, resource: bindSizedBuffer(ctx, ctx.splatSortPrefix!, count * 4) },
            { binding: 2, resource: bindSizedBuffer(ctx, scan.blockSums!, digits * 4) },
            { binding: 3, resource: { buffer: getSortShiftBuffer(ctx), offset: 0, size: 4 } }
        ] });
        const scatter = (keysIn: GPUBuffer, valuesIn: GPUBuffer, keysOut: GPUBuffer, valuesOut: GPUBuffer): GPUBindGroup => ctx.device.createBindGroup({ layout: getSplatSortScatterBindGroupLayout(ctx), entries: [
            { binding: 0, resource: bindSizedBuffer(ctx, keysIn, count * 4) },
            { binding: 1, resource: bindSizedBuffer(ctx, valuesIn, count * 4) },
            { binding: 2, resource: bindSizedBuffer(ctx, ctx.splatSortPrefix!, count * 4) },
            { binding: 3, resource: bindSizedBuffer(ctx, keysOut, count * 4) },
            { binding: 4, resource: bindSizedBuffer(ctx, valuesOut, count * 4) },
            { binding: 5, resource: bindSizedBuffer(ctx, scan.blockOffsets!, digits * 4) }
        ] });
        state.radixBindGroups = [
            ctx.device.createBindGroup({ layout: getSplatSortKeygenBindGroupLayout(ctx), entries: [
                { binding: 0, resource: bindSizedBuffer(ctx, field.centerOpacityBuffer, count * 16) },
                { binding: 1, resource: { buffer: state.transformBuffer } },
                { binding: 2, resource: bindSizedBuffer(ctx, ctx.splatSortKeyA!, count * 4) },
                { binding: 3, resource: bindSizedBuffer(ctx, ctx.splatSortIndexA!, count * 4) }
            ] }),
            flags(ctx.splatSortKeyA!), flags(ctx.splatSortKeyB!),
            scatter(ctx.splatSortKeyA!, ctx.splatSortIndexA!, ctx.splatSortKeyB!, ctx.splatSortIndexB!),
            scatter(ctx.splatSortKeyB!, ctx.splatSortIndexB!, ctx.splatSortKeyA!, ctx.splatSortIndexA!)
        ];
        state.scanSteps = [];
        buildSplatSortScanSteps(ctx, scan.blockSums!, digits, scan.blockOffsets!, 1, state.scanSteps);
        state.radixBindGroupKey = bindGroupKey;
        state.elementWorkgroups = workgroupsFolded(count, 256, ctx.device.limits.maxComputeWorkgroupsPerDimension);
        state.blockWorkgroups = workgroupsFolded(count, 1024, ctx.device.limits.maxComputeWorkgroupsPerDimension);
    }
    pass.setPipeline(getOrCreateSplatSortKeygenPipeline(ctx));
    pass.setBindGroup(0, state.radixBindGroups[0]!);
    pass.dispatchWorkgroups(...state.elementWorkgroups);
    let keyIn = ctx.splatSortKeyA!;
    let keyOut = ctx.splatSortKeyB!;
    let valueIn = ctx.splatSortIndexA!;
    let valueOut = ctx.splatSortIndexB!;
    for (let shift = 0, parity = 0; shift < 32; shift += SORT_DIGIT_BITS, parity ^= 1) {
        pass.setPipeline(getOrCreateSplatSortFlagsPipeline(ctx));
        pass.setBindGroup(0, state.radixBindGroups[1 + parity]!, sortShiftOffsets[shift / SORT_DIGIT_BITS]);
        pass.dispatchWorkgroups(...state.blockWorkgroups);
        encodeSortScanSteps(pass, state.scanSteps);
        pass.setPipeline(getOrCreateSplatSortScatterPipeline(ctx, shift));
        pass.setBindGroup(0, state.radixBindGroups[3 + parity]!);
        pass.dispatchWorkgroups(...state.elementWorkgroups);
        const nextKeyIn = keyOut;
        keyOut = keyOut === ctx.splatSortKeyA ? ctx.splatSortKeyB! : ctx.splatSortKeyA!;
        keyIn = nextKeyIn;
        const nextValueIn = valueOut;
        valueOut = valueOut === ctx.splatSortIndexA ? ctx.splatSortIndexB! : ctx.splatSortIndexA!;
        valueIn = nextValueIn;
    }
    return valueIn;
};

export const encodeSplatFieldSorts = (ctx: RendererContext, encoder: GPUCommandEncoder): void => {
    if (ctx.transparentSplatFieldDrawList.length === 0) return;
    let maxCount = 0;
    for (const item of ctx.transparentSplatFieldDrawList) {
        const field = item.field;
        if (!field.visible) continue;
        if (field.splatCount <= 0) continue;
        assertSortBinding(ctx, "SplatField", field.splatCount, field.splatCount * 16);
        if (field.splatCount > maxCount) maxCount = field.splatCount;
    }
    ensureSplatSortFrameCapacity(ctx, maxCount);
    for (const item of ctx.transparentSplatFieldDrawList) {
        const field = item.field;
        field.upload(ctx.device, ctx.queue);
        if (!field.centerOpacityBuffer || !field.rotationBuffer || !field.scaleBuffer) continue;
        if (field.splatCount <= 0) continue;
        const state = getOrCreateSplatFieldSortState(ctx, field);
        const signaturePtr = ctx.scratch.allocF32(16);
        mat4f.mul(signaturePtr, ctx.cameraUniformStagingPtr, field.transform.worldMatrixPtr as WasmPtr);
        const signature = wasm.f32view(signaturePtr, 16);
        let unchanged = state.valid && state.lastRevision === field.sortRevision && state.lastCount === field.splatCount;
        for (let i = 0; i < 16 && unchanged; i++) if (!Object.is(state.lastMvp[i], signature[i])) unchanged = false;
        if (unchanged) continue;
        const computePass = encoder.beginComputePass();
        const finalIndices = encodeSplatFieldSort(ctx, computePass, field, state);
        computePass.end();
        if (finalIndices && state.sortedIndexBuffer) {
            encoder.copyBufferToBuffer(finalIndices, 0, state.sortedIndexBuffer, 0, field.splatCount * 4);
            state.lastMvp.set(wasm.f32view(signaturePtr, 16));
            state.lastRevision = field.sortRevision;
            state.lastCount = field.splatCount;
            state.valid = false;
            ctx.encodedSortStates.push(state);
        }
    }
};

export const getOrCreateLatticeSpaceSortState = (ctx: RendererContext, space: LatticeSpace): LatticeSpaceSortState => {
    let state = ctx.latticeSpaceSortStates.get(space);
    if (!state) { state = { sortedIndexBuffer: null, sortedIndexCapacity: 0, identityRevision: -1, identityBindGroup: null, identityBindGroupKey: null, transformBuffer: null, lastMvp: new Float32Array(16), lastRevision: -1, lastCount: -1, valid: false, sortCount: 0, radixBindGroupKey: null, radixBindGroups: [], scanSteps: [], elementWorkgroups: [0, 1, 1], blockWorkgroups: [0, 1, 1] }; ctx.latticeSpaceSortStates.set(space, state); }
    if (!state.transformBuffer) state.transformBuffer = ctx.device.createBuffer({ label: "LatticeSpace.sortTransform", size: 64, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    if (space.drawCellCount > state.sortedIndexCapacity) {
        state.sortedIndexBuffer?.destroy();
        let capacity = Math.max(256, state.sortedIndexCapacity || 256);
        while (capacity < space.drawCellCount) capacity *= 2;
        assertSortBinding(ctx, "LatticeSpace", space.drawCellCount, space.drawCellCount * 4);
        capacity = clampSortCapacity(ctx, "LatticeSpace", space.drawCellCount, Math.min(capacity, Math.floor(ctx.device.limits.maxStorageBufferBindingSize / 4)));
        state.sortedIndexCapacity = capacity;
        state.sortedIndexBuffer = ctx.device.createBuffer({
            label: "LatticeSpace.sortedIndices",
            size: capacity * 4,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        state.valid = false;
        state.radixBindGroupKey = null;
        state.identityRevision = -1;
    }
    const revision = space.identityRevision;
    if (space.blendMode === BlendMode.Opaque && state.sortedIndexBuffer && state.identityRevision !== revision && space.uniformBuffer) {
        const count = space.drawCellCount;
        const key = `${getObjectId(ctx, space.uniformBuffer)}:${getObjectId(ctx, state.sortedIndexBuffer)}:${count}`;
        if (state.identityBindGroupKey !== key) {
            state.identityBindGroup = ctx.device.createBindGroup({ layout: getLatticeIdentityLayout(ctx), entries: [
                { binding: 0, resource: { buffer: space.uniformBuffer } },
                { binding: 3, resource: bindSizedBuffer(ctx, state.sortedIndexBuffer, count * 4) }
            ] });
            state.identityBindGroupKey = key;
        }
        const encoder = ctx.device.createCommandEncoder();
        const pass = encoder.beginComputePass();
        pass.setPipeline(getOrCreateLatticeSortIdentityPipeline(ctx));
        pass.setBindGroup(0, state.identityBindGroup!);
        pass.dispatchWorkgroups(...workgroupsFolded(count, 256, ctx.device.limits.maxComputeWorkgroupsPerDimension));
        pass.end();
        ctx.queue.submit([encoder.finish()]);
        state.identityRevision = revision;
        state.valid = false;
    }
    return state;
};

export const destroyLatticeSpaceSortState = (_ctx: RendererContext, space: LatticeSpace, state: LatticeSpaceSortState): void => {
    state.sortedIndexBuffer?.destroy();
    state.transformBuffer?.destroy();
    space.bindGroup = null;
    space.bindGroupKey = null;
};

export const ensureLatticeSortCapacity = (ctx: RendererContext, count: number): void => {
    if (count <= ctx.latticeSortCapacity) return;
    let capacity = Math.max(256, ctx.latticeSortCapacity || 256);
    while (capacity < count) capacity *= 2;
    capacity = clampSortCapacity(ctx, "LatticeSpace", count, capacity);
    for (const buffer of [ctx.latticeSortKeyA, ctx.latticeSortKeyB, ctx.latticeSortIndexA, ctx.latticeSortIndexB, ctx.latticeSortPrefix]) buffer?.destroy();
    const usage = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST;
    ctx.latticeSortCapacity = capacity;
    ctx.latticeSortKeyA = ctx.device.createBuffer({ size: capacity * 4, usage });
    ctx.latticeSortKeyB = ctx.device.createBuffer({ size: capacity * 4, usage });
    ctx.latticeSortIndexA = ctx.device.createBuffer({ size: capacity * 4, usage });
    ctx.latticeSortIndexB = ctx.device.createBuffer({ size: capacity * 4, usage });
    ctx.latticeSortPrefix = ctx.device.createBuffer({ size: capacity * 4, usage: GPUBufferUsage.STORAGE });
};

export const ensureLatticeSortScanLevel = (ctx: RendererContext, level: number, count: number): LatticeSpaceSortScanLevel => {
    while (ctx.latticeSortScanLevels.length <= level) ctx.latticeSortScanLevels.push({ blockSums: null, blockSumsCapacity: 0, blockOffsets: null, blockOffsetsCapacity: 0 });
    const scan = ctx.latticeSortScanLevels[level];
    if (count > scan.blockSumsCapacity) {
        scan.blockSums?.destroy();
        let capacity = Math.max(1, scan.blockSumsCapacity);
        while (capacity < count) capacity *= 2;
        capacity = clampSortCapacity(ctx, "LatticeSpace", count, capacity);
        scan.blockSumsCapacity = capacity;
        scan.blockSums = ctx.device.createBuffer({ size: capacity * 4, usage: GPUBufferUsage.STORAGE });
    }
    if (count > scan.blockOffsetsCapacity) {
        scan.blockOffsets?.destroy();
        let capacity = Math.max(1, scan.blockOffsetsCapacity);
        while (capacity < count) capacity *= 2;
        capacity = clampSortCapacity(ctx, "LatticeSpace", count, capacity);
        scan.blockOffsetsCapacity = capacity;
        scan.blockOffsets = ctx.device.createBuffer({ size: capacity * 4, usage: GPUBufferUsage.STORAGE });
    }
    return scan;
};

export const ensureLatticeSortFrameCapacity = (ctx: RendererContext, count: number): void => {
    if (count <= 0) return;
    ensureLatticeSortCapacity(ctx, count);
    let entries = SORT_RADIX * ceilDiv(count, 1024);
    ensureLatticeSortScanLevel(ctx, 0, entries);
    for (let level = 1; entries > 1; level++) {
        entries = ceilDiv(entries, 1024);
        ensureLatticeSortScanLevel(ctx, level, entries);
    }
};

export const getLatticeSpaceBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.latticeSpaceBindGroupLayout) return ctx.latticeSpaceBindGroupLayout;
    ctx.latticeSpaceBindGroupLayout = ctx.device.createBindGroupLayout({ entries: [
        { binding: 0, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
        { binding: 1, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
        { binding: 2, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } },
        { binding: 3, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT | GPUShaderStage.COMPUTE, buffer: { type: "uniform", minBindingSize: 240 } },
        { binding: 4, visibility: GPUShaderStage.FRAGMENT, sampler: { type: "filtering" } },
        { binding: 5, visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: "float", viewDimension: "1d" } }
    ] });
    return ctx.latticeSpaceBindGroupLayout;
};

export const getOrCreateLatticeSpacePipeline = (ctx: RendererContext, space: LatticeSpace): GPURenderPipeline => {
    const variant = (space.dimensionCount === 3 ? 1 : 0) | (space.blendMode === BlendMode.Opaque ? 0 : space.blendMode === BlendMode.Transparent ? 2 : 4) | (space.cullMode === CullMode.Back ? 0 : space.cullMode === CullMode.Front ? 8 : 16) | (space.depthTest ? 32 : 0) | (space.depthWrite ? 64 : 0);
    const known = ctx.latticeSpacePipelines.get(variant);
    if (known) return known;
    const remember = (pipeline: GPURenderPipeline): GPURenderPipeline => { if (!ctx.pipelineRequests) ctx.latticeSpacePipelines.set(variant, pipeline); return pipeline; };
    const key = ["latticespace", `rank=${space.dimensionCount}`, `blend=${space.blendMode}`, `cull=${space.cullMode}`, `depthTest=${space.depthTest ? 1 : 0}`, `depthWrite=${space.depthWrite ? 1 : 0}`, `fmt=${ctx.format}`].join("|");
    const cached = findRenderPipeline(ctx, key);
    if (cached) return remember(cached);
    const module = getOrCreateShaderModule(ctx, latticeSpaceWGSL);
    return remember(createRenderPipeline(ctx, key, {
        label: key,
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [ctx.globalBindGroupLayout, getLatticeSpaceBindGroupLayout(ctx)] }),
        vertex: { module, entryPoint: space.dimensionCount === 2 ? "vs_2d" : "vs_3d", buffers: [] },
        fragment: { module, entryPoint: space.dimensionCount === 2 ? "fs_2d" : "fs_3d", targets: [{ format: ctx.format, blend: getBlendState(ctx, space.blendMode) }] },
        primitive: { topology: "triangle-list", cullMode: space.dimensionCount === 2 ? "none" : getCullMode(ctx, space.cullMode) },
        depthStencil: { format: "depth24plus", depthWriteEnabled: space.depthWrite, depthCompare: space.depthTest ? "less" : "always" }
    }));
};

export const ensureLatticeSpaceBindGroup = (ctx: RendererContext, space: LatticeSpace): void => {
    space.upload(ctx.device, ctx.queue);
    if (space.colorMode !== "solid" && !space.dataBuffer) return;
    if (!space.uniformBuffer) {
        space.uniformBuffer = ctx.device.createBuffer({ label: "LatticeSpace.uniforms", size: space.getUniformBufferSize(), usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        space.bindGroupKey = null;
    }
    if (space.dirtyUniforms) {
        const data = space.getUniformData();
        ctx.queue.writeBuffer(space.uniformBuffer, 0, data.buffer, data.byteOffset, data.byteLength);
        space.markUniformsClean();
    }
    if (!ctx.latticeSpaceDummyF32Buffer) ctx.latticeSpaceDummyF32Buffer = ctx.device.createBuffer({ size: 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
    if (!ctx.latticeSpaceDummyU32Buffer) ctx.latticeSpaceDummyU32Buffer = ctx.device.createBuffer({ size: 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
    const sortedIndexBuffer = space.dimensionCount === 3 ? getOrCreateLatticeSpaceSortState(ctx, space).sortedIndexBuffer : ctx.latticeSpaceDummyU32Buffer;
    if (!sortedIndexBuffer) return;
    const dataBuffer = space.dataBuffer ?? ctx.latticeSpaceDummyF32Buffer;
    const maskBuffer = space.maskBuffer ?? ctx.latticeSpaceDummyU32Buffer;
    const colormap = space.getColormapForBinding();
    const colormapGPU = colormap.getGPUResources(ctx.device, ctx.queue);
    const key = `latticespace:${getObjectId(ctx, dataBuffer)}:${getObjectId(ctx, maskBuffer)}:${getObjectId(ctx, sortedIndexBuffer)}:${getObjectId(ctx, space.uniformBuffer)}:${space.getColormapKey()}`;
    if (space.bindGroup && space.bindGroupKey === key) return;
    space.bindGroup = ctx.device.createBindGroup({
        layout: getLatticeSpaceBindGroupLayout(ctx),
        entries: [
            { binding: 0, resource: { buffer: dataBuffer } },
            { binding: 1, resource: { buffer: maskBuffer } },
            { binding: 2, resource: { buffer: sortedIndexBuffer } },
            { binding: 3, resource: { buffer: space.uniformBuffer } },
            { binding: 4, resource: colormapGPU.sampler },
            { binding: 5, resource: colormapGPU.view }
        ]
    });
    space.bindGroupKey = key;
};

const getLatticeSortKeygenLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    return ctx.latticeSortKeygenBindGroupLayout ??= ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "uniform", minBindingSize: 240 } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "uniform", minBindingSize: 64 } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } }
        ]
    });
};

const getLatticeSortFlagsLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    return ctx.latticeSortFlagsBindGroupLayout ??= ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "uniform", hasDynamicOffset: true, minBindingSize: 4 } }
        ]
    });
};

const getLatticeSortScanBlockLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    return ctx.latticeSortScanBlockBindGroupLayout ??= ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } }
        ]
    });
};

const getLatticeSortScanAddLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    return ctx.latticeSortScanAddBindGroupLayout ??= ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } }
        ]
    });
};

const getLatticeSortScatterLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    return ctx.latticeSortScatterBindGroupLayout ??= ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 4, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } },
            { binding: 5, visibility: GPUShaderStage.COMPUTE, buffer: { type: "read-only-storage" } }
        ]
    });
};

const getLatticeIdentityLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    return ctx.latticeSortIdentityBindGroupLayout ??= ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: "uniform", minBindingSize: 240 } },
            { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: "storage" } }
        ]
    });
};

const latticePipeline = (ctx: RendererContext, key: string, shader: string, layout: GPUBindGroupLayout, constants?: Record<string, number>, entryPoint: string = "main"): GPUComputePipeline => {
    const cached = findComputePipeline(ctx, key);
    if (cached) return cached;
    return createComputePipeline(ctx, key, {
        layout: ctx.device.createPipelineLayout({ bindGroupLayouts: [layout] }),
        compute: { module: getOrCreateShaderModule(ctx, shader), entryPoint, ...(constants ? { constants } : {}) }
    });
};

const getOrCreateLatticeSortKeygenPipeline = (ctx: RendererContext): GPUComputePipeline => latticePipeline(ctx, "lattice:sort:keygen", latticeSpaceSortWGSL, getLatticeSortKeygenLayout(ctx));

const getOrCreateLatticeSortFlagsPipeline = (ctx: RendererContext): GPUComputePipeline => latticePipeline(ctx, "lattice:sort:flags", sortRadixFlagsU32WGSL, getLatticeSortFlagsLayout(ctx));

const getOrCreateLatticeSortScanBlockPipeline = (ctx: RendererContext): GPUComputePipeline => latticePipeline(ctx, "lattice:sort:scan:block", scanBlockExclusiveU32WGSL, getLatticeSortScanBlockLayout(ctx));

const getOrCreateLatticeSortScanAddPipeline = (ctx: RendererContext): GPUComputePipeline => latticePipeline(ctx, "lattice:sort:scan:add", scanAddBlockOffsetsU32WGSL, getLatticeSortScanAddLayout(ctx));

const getOrCreateLatticeSortScatterPipeline = (ctx: RendererContext, shift: number): GPUComputePipeline => latticePipeline(ctx, `lattice:sort:scatter:${shift}`, sortRadixScatterPairsU32WGSL, getLatticeSortScatterLayout(ctx), { SHIFT: shift });

const getOrCreateLatticeSortIdentityPipeline = (ctx: RendererContext): GPUComputePipeline => latticePipeline(ctx, "lattice:sort:identity", latticeSpaceSortWGSL, getLatticeIdentityLayout(ctx), undefined, "identity");

export const requestLatticeSortPipelines = (ctx: RendererContext): void => {
    if (ctx.opaqueLatticeSpaceDrawList.some((item) => item.space.dimensionCount === 3)) getOrCreateLatticeSortIdentityPipeline(ctx);
    if (!ctx.transparentLatticeSpaceDrawList.some((item) => item.space.dimensionCount === 3)) return;
    getOrCreateLatticeSortKeygenPipeline(ctx);
    getOrCreateLatticeSortFlagsPipeline(ctx);
    getOrCreateLatticeSortScanBlockPipeline(ctx);
    getOrCreateLatticeSortScanAddPipeline(ctx);
    for (let pass = 0; pass < SORT_PASSES; pass++) getOrCreateLatticeSortScatterPipeline(ctx, pass * SORT_DIGIT_BITS);
};

export const buildLatticeSortScanSteps = (ctx: RendererContext, input: GPUBuffer, count: number, output: GPUBuffer, level: number, steps: SortScanStep[]): void => {
    const blocks = ceilDiv(count, 1024);
    const scan = ensureLatticeSortScanLevel(ctx, level, blocks);
    const max = ctx.device.limits.maxComputeWorkgroupsPerDimension;
    steps.push({ pipeline: getOrCreateLatticeSortScanBlockPipeline(ctx), workgroups: workgroupsFolded(count, 1024, max), bindGroup: ctx.device.createBindGroup({ layout: getLatticeSortScanBlockLayout(ctx), entries: [
        { binding: 0, resource: bindSizedBuffer(ctx, input, count * 4) },
        { binding: 1, resource: bindSizedBuffer(ctx, output, count * 4) },
        { binding: 2, resource: bindSizedBuffer(ctx, scan.blockSums!, blocks * 4) }
    ] }) });
    if (blocks <= 1) return;
    buildLatticeSortScanSteps(ctx, scan.blockSums!, blocks, scan.blockOffsets!, level + 1, steps);
    steps.push({ pipeline: getOrCreateLatticeSortScanAddPipeline(ctx), workgroups: workgroupsFolded(count, 256, max), bindGroup: ctx.device.createBindGroup({ layout: getLatticeSortScanAddLayout(ctx), entries: [
        { binding: 0, resource: bindSizedBuffer(ctx, output, count * 4) },
        { binding: 1, resource: bindSizedBuffer(ctx, scan.blockOffsets!, blocks * 4) }
    ] }) });
};

export const encodeLatticeSpaceSort = (ctx: RendererContext, pass: GPUComputePassEncoder, space: LatticeSpace, state: LatticeSpaceSortState): GPUBuffer | null => {
    const count = space.drawCellCount;
    if (space.dimensionCount !== 3 || count <= 0 || !space.uniformBuffer || !state.transformBuffer || !state.sortedIndexBuffer) return null;
    ensureLatticeSortCapacity(ctx, count);
    const mvpPtr = ctx.scratch.allocF32(16);
    mat4f.mul(mvpPtr, ctx.cameraUniformStagingPtr, space.transform.worldMatrixPtr as WasmPtr);
    ctx.queue.writeBuffer(state.transformBuffer, 0, driver.bytes(), mvpPtr, 64);
    const digits = SORT_RADIX * ceilDiv(count, 1024);
    const scan = ensureLatticeSortScanLevel(ctx, 0, digits);
    const bindGroupKey = [count, space.uniformBuffer, state.transformBuffer, ctx.latticeSortKeyA, ctx.latticeSortKeyB, ctx.latticeSortIndexA, ctx.latticeSortIndexB, ctx.latticeSortPrefix, scan.blockSums, scan.blockOffsets].map((value) => typeof value === "number" ? value : getObjectId(ctx, value!)).join(":") + sortScanKey(ctx, ctx.latticeSortScanLevels, digits);
    if (state.radixBindGroupKey !== bindGroupKey) {
        const flags = (keys: GPUBuffer): GPUBindGroup => ctx.device.createBindGroup({ layout: getLatticeSortFlagsLayout(ctx), entries: [
            { binding: 0, resource: bindSizedBuffer(ctx, keys, count * 4) },
            { binding: 1, resource: bindSizedBuffer(ctx, ctx.latticeSortPrefix!, count * 4) },
            { binding: 2, resource: bindSizedBuffer(ctx, scan.blockSums!, digits * 4) },
            { binding: 3, resource: { buffer: getSortShiftBuffer(ctx), offset: 0, size: 4 } }
        ] });
        const scatter = (keysIn: GPUBuffer, valuesIn: GPUBuffer, keysOut: GPUBuffer, valuesOut: GPUBuffer): GPUBindGroup => ctx.device.createBindGroup({ layout: getLatticeSortScatterLayout(ctx), entries: [
            { binding: 0, resource: bindSizedBuffer(ctx, keysIn, count * 4) },
            { binding: 1, resource: bindSizedBuffer(ctx, valuesIn, count * 4) },
            { binding: 2, resource: bindSizedBuffer(ctx, ctx.latticeSortPrefix!, count * 4) },
            { binding: 3, resource: bindSizedBuffer(ctx, keysOut, count * 4) },
            { binding: 4, resource: bindSizedBuffer(ctx, valuesOut, count * 4) },
            { binding: 5, resource: bindSizedBuffer(ctx, scan.blockOffsets!, digits * 4) }
        ] });
        state.radixBindGroups = [
            ctx.device.createBindGroup({ layout: getLatticeSortKeygenLayout(ctx), entries: [
                { binding: 0, resource: { buffer: space.uniformBuffer } },
                { binding: 1, resource: { buffer: state.transformBuffer } },
                { binding: 2, resource: bindSizedBuffer(ctx, ctx.latticeSortKeyA!, count * 4) },
                { binding: 3, resource: bindSizedBuffer(ctx, ctx.latticeSortIndexA!, count * 4) }
            ] }),
            flags(ctx.latticeSortKeyA!), flags(ctx.latticeSortKeyB!),
            scatter(ctx.latticeSortKeyA!, ctx.latticeSortIndexA!, ctx.latticeSortKeyB!, ctx.latticeSortIndexB!),
            scatter(ctx.latticeSortKeyB!, ctx.latticeSortIndexB!, ctx.latticeSortKeyA!, ctx.latticeSortIndexA!)
        ];
        state.scanSteps = [];
        buildLatticeSortScanSteps(ctx, scan.blockSums!, digits, scan.blockOffsets!, 1, state.scanSteps);
        state.radixBindGroupKey = bindGroupKey;
        state.elementWorkgroups = workgroupsFolded(count, 256, ctx.device.limits.maxComputeWorkgroupsPerDimension);
        state.blockWorkgroups = workgroupsFolded(count, 1024, ctx.device.limits.maxComputeWorkgroupsPerDimension);
    }
    pass.setPipeline(getOrCreateLatticeSortKeygenPipeline(ctx));
    pass.setBindGroup(0, state.radixBindGroups[0]!);
    pass.dispatchWorkgroups(...state.elementWorkgroups);
    let keyIn = ctx.latticeSortKeyA!;
    let keyOut = ctx.latticeSortKeyB!;
    let valueIn = ctx.latticeSortIndexA!;
    let valueOut = ctx.latticeSortIndexB!;
    for (let shift = 0, parity = 0; shift < 32; shift += SORT_DIGIT_BITS, parity ^= 1) {
        pass.setPipeline(getOrCreateLatticeSortFlagsPipeline(ctx));
        pass.setBindGroup(0, state.radixBindGroups[1 + parity]!, sortShiftOffsets[shift / SORT_DIGIT_BITS]);
        pass.dispatchWorkgroups(...state.blockWorkgroups);
        encodeSortScanSteps(pass, state.scanSteps);
        pass.setPipeline(getOrCreateLatticeSortScatterPipeline(ctx, shift));
        pass.setBindGroup(0, state.radixBindGroups[3 + parity]!);
        pass.dispatchWorkgroups(...state.elementWorkgroups);
        [keyIn, keyOut] = [keyOut, keyIn];
        [valueIn, valueOut] = [valueOut, valueIn];
    }
    return valueIn;
};

export const encodeLatticeSpaceSorts = (ctx: RendererContext, encoder: GPUCommandEncoder): void => {
    let maximum = 0;
    for (const item of ctx.transparentLatticeSpaceDrawList) {
        if (item.space.dimensionCount !== 3 || item.space.drawCellCount <= 0) continue;
        assertSortBinding(ctx, "LatticeSpace", item.space.drawCellCount, item.space.drawCellCount * 4);
        maximum = Math.max(maximum, item.space.drawCellCount);
    }
    if (maximum <= 0) return;
    ensureLatticeSortFrameCapacity(ctx, maximum);
    for (const item of ctx.transparentLatticeSpaceDrawList) {
        const space = item.space;
        if (space.dimensionCount !== 3 || space.drawCellCount <= 0) continue;
        ensureLatticeSpaceBindGroup(ctx, space);
        const state = getOrCreateLatticeSpaceSortState(ctx, space);
        const signaturePtr = ctx.scratch.allocF32(16);
        mat4f.mul(signaturePtr, ctx.cameraUniformStagingPtr, space.transform.worldMatrixPtr as WasmPtr);
        const signature = wasm.f32view(signaturePtr, 16);
        let unchanged = state.valid && state.lastRevision === space.sortRevision && state.lastCount === space.drawCellCount;
        for (let i = 0; i < 16 && unchanged; i++) if (!Object.is(state.lastMvp[i], signature[i])) unchanged = false;
        if (unchanged) continue;
        const pass = encoder.beginComputePass();
        const result = encodeLatticeSpaceSort(ctx, pass, space, state);
        pass.end();
        if (result && state.sortedIndexBuffer) {
            encoder.copyBufferToBuffer(result, 0, state.sortedIndexBuffer, 0, space.drawCellCount * 4);
            state.lastMvp.set(wasm.f32view(signaturePtr, 16));
            state.lastRevision = space.sortRevision;
            state.lastCount = space.drawCellCount;
            state.valid = false;
            ctx.encodedSortStates.push(state);
            state.identityRevision = -1;
        }
    }
};

export const commitEncodedSorts = (ctx: RendererContext): void => {
    for (const state of ctx.encodedSortStates) { state.valid = true; state.sortCount++; }
    ctx.encodedSortStates.length = 0;
};

export const getPointCloudBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.pointCloudBindGroupLayout) return ctx.pointCloudBindGroupLayout;
    ctx.pointCloudBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            {
                binding: 0,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                buffer: { type: "read-only-storage" }
            },
            {
                binding: 1,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                buffer: { type: "uniform", minBindingSize: 112 }
            },
            {
                binding: 2,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                sampler: { type: "filtering" }
            },
            {
                binding: 3,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                texture: { sampleType: "float", viewDimension: "1d" }
            },
            {
                binding: 4,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                buffer: { type: "read-only-storage" }
            }
        ]
    });
    return ctx.pointCloudBindGroupLayout;
};

export const getPointCloudPipelineCacheKey = (ctx: RendererContext, cloud: PointCloud): string => {
    return ["pointcloud", `blend=${cloud.blendMode}`, `depthTest=${cloud.depthTest ? 1 : 0}`, `depthWrite=${cloud.depthWrite ? 1 : 0}`, `fmt=${ctx.format}`].join("|");
};

export const getOrCreatePointCloudPipeline = (ctx: RendererContext, cloud: PointCloud): GPURenderPipeline => {
    const variant = (cloud.blendMode === BlendMode.Opaque ? 0 : cloud.blendMode === BlendMode.Transparent ? 1 : 2) | (cloud.depthTest ? 4 : 0) | (cloud.depthWrite ? 8 : 0);
    const known = ctx.pointCloudPipelines.get(variant);
    if (known) return known;
    const remember = (pipeline: GPURenderPipeline): GPURenderPipeline => { if (!ctx.pipelineRequests) ctx.pointCloudPipelines.set(variant, pipeline); return pipeline; };
    const key = getPointCloudPipelineCacheKey(ctx, cloud);
    const cached = findRenderPipeline(ctx, key);
    if (cached) return remember(cached);
    const shaderModule = getOrCreateShaderModule(ctx, pointCloudWGSL);
    const bindGroupLayout = getPointCloudBindGroupLayout(ctx);
    const pipelineLayout = ctx.device.createPipelineLayout({
        bindGroupLayouts: [ctx.globalBindGroupLayout, bindGroupLayout]
    });
    const blend = getBlendState(ctx, cloud.blendMode);
    return remember(createRenderPipeline(ctx, key, {
        label: key,
        layout: pipelineLayout,
        vertex: {
            module: shaderModule,
            entryPoint: "vs_main",
            buffers: []
        },
        fragment: {
            module: shaderModule,
            entryPoint: "fs_main",
            targets: [
                {
                    format: ctx.format,
                    blend
                }
            ]
        },
        primitive: {
            topology: "triangle-list",
            cullMode: "none"
        },
        depthStencil: { format: "depth24plus", depthWriteEnabled: cloud.depthWrite, depthCompare: cloud.depthTest ? "less" : "always" }
    }));
};

export const getPointCloudBindGroupKey = (ctx: RendererContext, cloud: PointCloud): string => {
    const points = cloud.pointsBuffer;
    const colors = cloud.colorsBuffer;
    const uniforms = cloud.uniformBuffer;
    return `pointcloud:${points ? getObjectId(ctx, points) : 0}:${colors ? getObjectId(ctx, colors) : 0}:${uniforms ? getObjectId(ctx, uniforms) : 0}:${cloud.getColormapKey()}`;
};

export const ensurePointCloudBindGroup = (ctx: RendererContext, cloud: PointCloud): void => {
    cloud.upload(ctx.device, ctx.queue);
    if (!cloud.pointsBuffer) return;
    if (cloud.pointCount <= 0) return;
    if (!cloud.uniformBuffer) {
        cloud.uniformBuffer = ctx.device.createBuffer({
            size: cloud.getUniformBufferSize(),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        cloud.bindGroupKey = null;
    }
    if (cloud.dirtyUniforms) {
        const data = cloud.getUniformData();
        ctx.queue.writeBuffer(cloud.uniformBuffer, 0, data.buffer, data.byteOffset, data.byteLength);
        cloud.markUniformsClean();
    }
    if (!ctx.pointCloudDummyColorsBuffer) {
        ctx.pointCloudDummyColorsBuffer = ctx.device.createBuffer({
            size: 16,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const white = new Float32Array([1, 1, 1, 1]);
        ctx.queue.writeBuffer(ctx.pointCloudDummyColorsBuffer, 0, white.buffer, white.byteOffset, white.byteLength);
    }
    const key = getPointCloudBindGroupKey(ctx, cloud);
    if (cloud.bindGroup && cloud.bindGroupKey === key) return;
    const layout = getPointCloudBindGroupLayout(ctx);
    const cmapGPU = cloud.getColormapForBinding().getGPUResources(ctx.device, ctx.queue);
    cloud.bindGroup = ctx.device.createBindGroup({
        layout,
        entries: [
            { binding: 0, resource: { buffer: cloud.pointsBuffer } },
            { binding: 1, resource: { buffer: cloud.uniformBuffer } },
            { binding: 2, resource: cmapGPU.sampler },
            { binding: 3, resource: cmapGPU.view },
            { binding: 4, resource: { buffer: cloud.colorsBuffer ?? ctx.pointCloudDummyColorsBuffer } }
        ]
    });
    cloud.bindGroupKey = key;
};

export const getGlyphFieldBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.glyphFieldBindGroupLayout) return ctx.glyphFieldBindGroupLayout;
    ctx.glyphFieldBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            {
                binding: 0,
                visibility: GPUShaderStage.VERTEX,
                buffer: { type: "read-only-storage" }
            },
            {
                binding: 1,
                visibility: GPUShaderStage.VERTEX,
                buffer: { type: "read-only-storage" }
            },
            {
                binding: 2,
                visibility: GPUShaderStage.VERTEX,
                buffer: { type: "read-only-storage" }
            },
            {
                binding: 3,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                buffer: { type: "read-only-storage" }
            },
            {
                binding: 4,
                visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                buffer: { type: "uniform", minBindingSize: 112 }
            },
            {
                binding: 5,
                visibility: GPUShaderStage.FRAGMENT,
                sampler: { type: "filtering" }
            },
            {
                binding: 6,
                visibility: GPUShaderStage.FRAGMENT,
                texture: { sampleType: "float", viewDimension: "1d" }
            }
        ]
    });
    return ctx.glyphFieldBindGroupLayout;
};

export const getOrCreateGlyphFieldPipeline = (ctx: RendererContext, field: GlyphField): GPURenderPipeline => {
    const key = `glyphfield:${ctx.format}:${field.blendMode}:${field.depthWrite ? 1 : 0}:${field.depthTest ? 1 : 0}:${field.cullMode}`;
    const cached = findRenderPipeline(ctx, key);
    if (cached) return cached;
    const shaderCode = glyphFieldWGSL;
    const shaderModule = getOrCreateShaderModule(ctx, shaderCode);
    const layout = ctx.device.createPipelineLayout({
        bindGroupLayouts: [ctx.globalBindGroupLayout, getGlyphFieldBindGroupLayout(ctx)]
    });
    return createRenderPipeline(ctx, key, {
        layout,
        vertex: {
            module: shaderModule,
            entryPoint: "vs_main",
            buffers: [
                {
                    arrayStride: 12,
                    attributes: [{ shaderLocation: 0, offset: 0, format: "float32x3" }]
                },
                {
                    arrayStride: 12,
                    attributes: [{ shaderLocation: 1, offset: 0, format: "float32x3" }]
                }
            ]
        },
        fragment: {
            module: shaderModule,
            entryPoint: "fs_main",
            targets: [{ format: ctx.format, blend: getBlendState(ctx, field.blendMode) }]
        },
        primitive: {
            topology: "triangle-list",
            cullMode: getCullMode(ctx, field.cullMode)
        },
        depthStencil: { format: "depth24plus", depthWriteEnabled: field.depthWrite, depthCompare: field.depthTest ? "less" : "always" }
    });
};

export const getGlyphFieldBindGroupKey = (ctx: RendererContext, field: GlyphField): string => {
    const p = field.positionsBuffer;
    const r = field.rotationsBuffer;
    const s = field.scalesBuffer;
    const a = field.attributesBuffer;
    const u = field.uniformBuffer;
    return `glyphfield:${p ? getObjectId(ctx, p) : 0}:${r ? getObjectId(ctx, r) : 0}:${s ? getObjectId(ctx, s) : 0}:${a ? getObjectId(ctx, a) : 0}:${u ? getObjectId(ctx, u) : 0}:${field.getColormapKey()}`;
};

export const ensureGlyphFieldBindGroup = (ctx: RendererContext, field: GlyphField): void => {
    field.upload(ctx.device, ctx.queue);
    if (!field.positionsBuffer) return;
    if (!field.rotationsBuffer) return;
    if (!field.scalesBuffer) return;
    if (field.instanceCount <= 0) return;
    if (!field.uniformBuffer) {
        field.uniformBuffer = ctx.device.createBuffer({
            size: field.getUniformBufferSize(),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        field.bindGroupKey = null;
    }
    if (field.dirtyUniforms) {
        const data = field.getUniformData();
        ctx.queue.writeBuffer(field.uniformBuffer, 0, data.buffer, data.byteOffset, data.byteLength);
        field.markUniformsClean();
    }
    if (!field.attributesBuffer) {
        if (!ctx.glyphFieldDummyAttributesBuffer) {
            ctx.glyphFieldDummyAttributesBuffer = ctx.device.createBuffer({
                size: 16,
                usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
            });
        }
        field.attributesBuffer = ctx.glyphFieldDummyAttributesBuffer;
        field.bindGroupKey = null;
    }
    const key = getGlyphFieldBindGroupKey(ctx, field);
    if (field.bindGroup && field.bindGroupKey === key) return;
    const layout = getGlyphFieldBindGroupLayout(ctx);
    const cmapGPU = field.getColormapForBinding().getGPUResources(ctx.device, ctx.queue);
    field.bindGroup = ctx.device.createBindGroup({
        layout,
        entries: [
            { binding: 0, resource: { buffer: field.positionsBuffer } },
            { binding: 1, resource: { buffer: field.rotationsBuffer } },
            { binding: 2, resource: { buffer: field.scalesBuffer } },
            { binding: 3, resource: { buffer: field.attributesBuffer } },
            { binding: 4, resource: { buffer: field.uniformBuffer } },
            { binding: 5, resource: cmapGPU.sampler },
            { binding: 6, resource: cmapGPU.view }
        ]
    });
    field.bindGroupKey = key;
};

export const getNodeLinkBindGroupLayout = (ctx: RendererContext): GPUBindGroupLayout => {
    if (ctx.nodeLinkBindGroupLayout) return ctx.nodeLinkBindGroupLayout;
    ctx.nodeLinkBindGroupLayout = ctx.device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 1, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 2, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 3, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } },
            { binding: 4, visibility: GPUShaderStage.VERTEX, buffer: { type: "read-only-storage" } },
            { binding: 5, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 6, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "read-only-storage" } },
            { binding: 7, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: "uniform", minBindingSize: 256 } },
            { binding: 8, visibility: GPUShaderStage.FRAGMENT, sampler: { type: "filtering" } },
            { binding: 9, visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: "float", viewDimension: "1d" } },
            { binding: 10, visibility: GPUShaderStage.FRAGMENT, sampler: { type: "filtering" } },
            { binding: 11, visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: "float", viewDimension: "1d" } }
        ]
    });
    return ctx.nodeLinkBindGroupLayout;
};

export const getNodeLinkPipelineCacheKey = (ctx: RendererContext, link: NodeLink, passKind: NodeLinkDrawItem["passKind"]): string => {
    const cull = (passKind === "node-solid" || passKind === "edge-cylinders") ? link.cullMode : "none";
    return ["nodelink", passKind, `blend=${link.blendMode}`, `depthTest=${link.depthTest ? 1 : 0}`, `depthWrite=${link.depthWrite ? 1 : 0}`, `cull=${cull}`, `fmt=${ctx.format}`].join("|");
};

export const getOrCreateNodeLinkPipeline = (ctx: RendererContext, link: NodeLink, passKind: NodeLinkDrawItem["passKind"]): GPURenderPipeline => {
    const key = getNodeLinkPipelineCacheKey(ctx, link, passKind);
    const cached = findRenderPipeline(ctx, key);
    if (cached) return cached;
    const shaderModule = getOrCreateShaderModule(ctx, nodeLinkWGSL);
    const layout = ctx.device.createPipelineLayout({ bindGroupLayouts: [ctx.globalBindGroupLayout, getNodeLinkBindGroupLayout(ctx)] });
    let vertexEntry = "vs_node_points";
    let fragmentEntry = "fs_node";
    let buffers: GPUVertexBufferLayout[] = [];
    let topology: GPUPrimitiveTopology = "triangle-list";
    let cullMode: GPUCullMode = "none";
    if (passKind === "node-solid") {
        vertexEntry = "vs_node_solid";
        fragmentEntry = "fs_node";
        buffers = [
            { arrayStride: 12, attributes: [{ shaderLocation: 0, offset: 0, format: "float32x3" }] },
            { arrayStride: 12, attributes: [{ shaderLocation: 1, offset: 0, format: "float32x3" }] }
        ];
        topology = "triangle-list";
        cullMode = getCullMode(ctx, link.cullMode);
    } else if (passKind === "edge-lines") {
        vertexEntry = "vs_edge_lines";
        fragmentEntry = "fs_edge";
        buffers = [];
        topology = "line-list";
        cullMode = "none";
    } else if (passKind === "edge-cylinders") {
        vertexEntry = "vs_edge_cylinders";
        fragmentEntry = "fs_edge";
        buffers = [
            { arrayStride: 12, attributes: [{ shaderLocation: 0, offset: 0, format: "float32x3" }] },
            { arrayStride: 12, attributes: [{ shaderLocation: 1, offset: 0, format: "float32x3" }] }
        ];
        topology = "triangle-list";
        cullMode = getCullMode(ctx, link.cullMode);
    }
    return createRenderPipeline(ctx, key, {
        label: key,
        layout,
        vertex: { module: shaderModule, entryPoint: vertexEntry, buffers },
        fragment: { module: shaderModule, entryPoint: fragmentEntry, targets: [{ format: ctx.format, blend: getBlendState(ctx, link.blendMode) }] },
        primitive: { topology, cullMode },
        depthStencil: { format: "depth24plus", depthWriteEnabled: link.depthWrite, depthCompare: link.depthTest ? "less" : "always" }
    });
};

export const getNodeLinkBindGroupKey = (ctx: RendererContext, link: NodeLink): string => {
    const np = link.nodePositionsBuffer;
    const ns = link.nodeScalarsBuffer;
    const nc = link.nodeColorsBuffer;
    const nr = link.nodeRadiiBuffer;
    const ep = link.edgesBuffer;
    const es = link.edgeScalarsBuffer;
    const ec = link.edgeColorsBuffer;
    const u = link.uniformBuffer;
    return `nodelink:${np ? getObjectId(ctx, np) : 0}:${ns ? getObjectId(ctx, ns) : 0}:${nc ? getObjectId(ctx, nc) : 0}:${nr ? getObjectId(ctx, nr) : 0}:${ep ? getObjectId(ctx, ep) : 0}:${es ? getObjectId(ctx, es) : 0}:${ec ? getObjectId(ctx, ec) : 0}:${u ? getObjectId(ctx, u) : 0}:${link.getNodeColormapKey()}:${link.getEdgeColormapKey()}`;
};

export const ensureNodeLinkBindGroup = (ctx: RendererContext, link: NodeLink): void => {
    link.upload(ctx.device, ctx.queue);
    if (!link.nodePositionsBuffer) return;
    if (!link.uniformBuffer) {
        link.uniformBuffer = ctx.device.createBuffer({ size: link.getUniformBufferSize(), usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        link.bindGroupKey = null;
    }
    if (link.dirtyUniforms) {
        const data = link.getUniformData();
        ctx.queue.writeBuffer(link.uniformBuffer, 0, data.buffer, data.byteOffset, data.byteLength);
        link.markUniformsClean();
    }
    if (!ctx.nodeLinkDummyF32Buffer) ctx.nodeLinkDummyF32Buffer = ctx.device.createBuffer({ size: 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
    if (!ctx.nodeLinkDummyU32Buffer) ctx.nodeLinkDummyU32Buffer = ctx.device.createBuffer({ size: 8, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
    const key = getNodeLinkBindGroupKey(ctx, link);
    if (link.bindGroup && link.bindGroupKey === key) return;
    const nodeCmap = link.getNodeColormapForBinding().getGPUResources(ctx.device, ctx.queue);
    const edgeCmap = link.getEdgeColormapForBinding().getGPUResources(ctx.device, ctx.queue);
    link.bindGroup = ctx.device.createBindGroup({
        layout: getNodeLinkBindGroupLayout(ctx),
        entries: [
            { binding: 0, resource: { buffer: link.nodePositionsBuffer ?? ctx.nodeLinkDummyF32Buffer } },
            { binding: 1, resource: { buffer: link.nodeScalarsBuffer ?? ctx.nodeLinkDummyF32Buffer } },
            { binding: 2, resource: { buffer: link.nodeColorsBuffer ?? ctx.nodeLinkDummyF32Buffer } },
            { binding: 3, resource: { buffer: link.nodeRadiiBuffer ?? ctx.nodeLinkDummyF32Buffer } },
            { binding: 4, resource: { buffer: link.edgesBuffer ?? ctx.nodeLinkDummyU32Buffer } },
            { binding: 5, resource: { buffer: link.edgeScalarsBuffer ?? ctx.nodeLinkDummyF32Buffer } },
            { binding: 6, resource: { buffer: link.edgeColorsBuffer ?? ctx.nodeLinkDummyF32Buffer } },
            { binding: 7, resource: { buffer: link.uniformBuffer } },
            { binding: 8, resource: nodeCmap.sampler },
            { binding: 9, resource: nodeCmap.view },
            { binding: 10, resource: edgeCmap.sampler },
            { binding: 11, resource: edgeCmap.view }
        ]
    });
    link.bindGroupKey = key;
};
