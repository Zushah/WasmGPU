/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { TransformStore } from "./transform";
import { Geometry } from "../graphics/geometry";
import { BlendMode, Material, StandardMaterial } from "../graphics/material";
import type { Camera } from "../world/camera";
import { Mesh, getMeshLocalBoundsSource, getMeshVertexBuffers, getMeshVertexSource, hasMeshMorphRuntime } from "../world/mesh";
import type { Scene } from "../world/scene";
import { PointCloud } from "../world/pointcloud";
import { SplatField } from "../world/splatfield";
import { GlyphField } from "../world/glyphfield";
import { NodeLink } from "../world/nodelink";
import { LatticeSpace } from "../world/latticespace";
import { cullf, wasm } from "../wasm";
import type { WasmPtr } from "../wasm";
import type { RendererContext } from "./context";
import type { DrawItem, GlyphFieldDrawItem, LatticeSpaceDrawItem, NodeLinkDrawItem, PointCloudDrawItem, SplatFieldDrawItem, TransparentDrawItem } from "./types";
import { bindModelUniform, getObjectId } from "./resources";
import { destroyLatticeSpaceSortState, destroySplatFieldSortState, ensureGlyphFieldBindGroup, ensureLatticeSpaceBindGroup, ensureNodeLinkBindGroup, ensurePointCloudBindGroup, ensureSplatFieldBindGroup, getSkinJointIndicesPtr, getOrCreateGlyphFieldPipeline, getOrCreateLatticeSpacePipeline, getOrCreateNodeLinkPipeline, getOrCreatePointCloudPipeline, getOrCreateSplatFieldPipeline, warmSkinResources } from "./objects";
import { ensureMaterialBindGroup, getOrCreatePipeline, isMirroredWorldMatrix, materialSupportsSkinning } from "./materials";
import { isOpticallyTransmissiveMaterial } from "./transmission";

const transparentTypeOrder = (item: TransparentDrawItem): number => {
    if ("mesh" in item) return 0;
    if ("field" in item && "geometry" in item) return 1;
    if ("cloud" in item) return 2;
    if ("link" in item) return 3;
    if ("space" in item) return 4;
    return 5;
};

export const compareTransparentDrawItems = (a: TransparentDrawItem, b: TransparentDrawItem): number => {
    const depth = b.sortKey - a.sortKey;
    if (depth !== 0) return depth;
    const pipeline = a.pipelineId - b.pipelineId;
    if (pipeline !== 0) return pipeline;
    if ("mesh" in a && "mesh" in b) return (a.materialId - b.materialId) || (a.geometryId - b.geometryId) || (a.vertexSourceId - b.vertexSourceId) || ((a.skinned ? 1 : 0) - (b.skinned ? 1 : 0)) || ((a.skinned8 ? 1 : 0) - (b.skinned8 ? 1 : 0));
    if ("cloud" in a && "cloud" in b) return a.cloudId - b.cloudId;
    if ("field" in a && "geometry" in a && "field" in b && "geometry" in b) return (a.geometryId - b.geometryId) || (a.fieldId - b.fieldId);
    if ("link" in a && "link" in b) return (a.geometryId - b.geometryId) || (a.linkId - b.linkId);
    if ("field" in a && !("geometry" in a) && "field" in b && !("geometry" in b)) return a.fieldId - b.fieldId;
    if ("space" in a && "space" in b) return a.spaceId - b.spaceId;
    return transparentTypeOrder(a) - transparentTypeOrder(b);
};

export const acquireDrawItem = (ctx: RendererContext): DrawItem => {
    const i = ctx.drawItemPoolUsed++;
    let item = ctx.drawItemPool[i];
    if (!item) {
        item = {
            mesh: null as unknown as Mesh,
            geometry: null as unknown as Geometry,
            material: null as unknown as Material,
            pipeline: null as unknown as GPURenderPipeline,
            pipelineId: 0,
            materialId: 0,
            geometryId: 0,
            vertexSourceId: 0,
            skinned: false,
            skinned8: false,
            mirrored: false,
            receiveShadow: false,
            sortKey: 0
        };
        ctx.drawItemPool[i] = item;
    }
    return item;
};

export const acquirePointCloudDrawItem = (ctx: RendererContext): PointCloudDrawItem => {
    const i = ctx.pointCloudDrawItemPoolUsed++;
    let item = ctx.pointCloudDrawItemPool[i];
    if (!item) {
        item = { cloud: null as unknown as PointCloud, pipeline: null as unknown as GPURenderPipeline, pipelineId: 0, cloudId: 0, sortKey: 0 };
        ctx.pointCloudDrawItemPool[i] = item;
    }
    return item;
};

export const acquireSplatFieldDrawItem = (ctx: RendererContext): SplatFieldDrawItem => {
    const i = ctx.splatFieldDrawItemPoolUsed++;
    let item = ctx.splatFieldDrawItemPool[i];
    if (!item) {
        item = { field: null as unknown as SplatField, pipeline: null as unknown as GPURenderPipeline, pipelineId: 0, fieldId: 0, sortKey: 0 };
        ctx.splatFieldDrawItemPool[i] = item;
    }
    return item;
};

export const acquireGlyphFieldDrawItem = (ctx: RendererContext): GlyphFieldDrawItem => {
    const i = ctx.glyphFieldDrawItemPoolUsed++;
    let item = ctx.glyphFieldDrawItemPool[i];
    if (!item) {
        item = { field: null as unknown as GlyphField, geometry: null as unknown as Geometry, pipeline: null as unknown as GPURenderPipeline, pipelineId: 0, geometryId: 0, fieldId: 0, sortKey: 0 };
        ctx.glyphFieldDrawItemPool[i] = item;
    }
    return item;
};

export const acquireNodeLinkDrawItem = (ctx: RendererContext): NodeLinkDrawItem => {
    const i = ctx.nodeLinkDrawItemPoolUsed++;
    let item = ctx.nodeLinkDrawItemPool[i];
    if (!item) {
        item = { link: null as unknown as NodeLink, pipeline: null as unknown as GPURenderPipeline, pipelineId: 0, linkId: 0, passKind: "node-points", geometry: null, geometryId: 0, sortKey: 0 };
        ctx.nodeLinkDrawItemPool[i] = item;
    }
    return item;
};

export const acquireLatticeSpaceDrawItem = (ctx: RendererContext): LatticeSpaceDrawItem => {
    const i = ctx.latticeSpaceDrawItemPoolUsed++;
    let item = ctx.latticeSpaceDrawItemPool[i];
    if (!item) { item = { space: null as unknown as LatticeSpace, pipeline: null as unknown as GPURenderPipeline, pipelineId: 0, spaceId: 0, sortKey: 0 }; ctx.latticeSpaceDrawItemPool[i] = item; }
    return item;
};

export const recordFrustumCounts = (ctx: RendererContext, tested: number, visible: number): void => {
    ctx.frameFrustumTested += tested;
    ctx.frameFrustumVisible += visible;
};

const isSkinnedMesh = (ctx: RendererContext, mesh: Mesh): boolean => mesh.skin !== null && mesh.geometry.hasSkinAttributes && materialSupportsSkinning(ctx, mesh.material);

const isSkinnedMeshInFrustum = (ctx: RendererContext, mesh: Mesh): boolean => {
    const { skin } = mesh.skin!;
    const { boundsCenter, boundsRadius } = getMeshLocalBoundsSource(mesh);
    return cullf.skinnedSpheresFrustum(ctx.frustumPlanesPtr, TransformStore.global().worldPtr, getSkinJointIndicesPtr(ctx, skin), skin.invBindPtr, skin.jointCount, boundsCenter[0], boundsCenter[1], boundsCenter[2], boundsRadius);
};

type CullSphere = {
    readonly boundsCenter: ArrayLike<number>;
    readonly boundsRadius: number;
};

export type WorldSphereBatch = {
    worldPtrsPtr: WasmPtr;
    localCentersPtr: WasmPtr;
    localRadiiPtr: WasmPtr;
    centersPtr: WasmPtr;
    radiiPtr: WasmPtr;
    visiblePtr: WasmPtr;
    worldPtrs: Uint32Array;
    localCenters: Float32Array;
    localRadii: Float32Array;
};

export const allocWorldSpheres = (ctx: RendererContext, count: number): WorldSphereBatch => {
    const worldPtrsPtr = ctx.scratch.alloc(count * 4, 4);
    const localCentersPtr = ctx.scratch.allocF32(count * 3);
    const localRadiiPtr = ctx.scratch.allocF32(count);
    const centersPtr = ctx.scratch.allocF32(count * 3);
    const radiiPtr = ctx.scratch.allocF32(count);
    const visiblePtr = ctx.scratch.alloc(count * 4, 4);
    return {
        worldPtrsPtr, localCentersPtr, localRadiiPtr, centersPtr, radiiPtr, visiblePtr,
        worldPtrs: wasm.u32view(worldPtrsPtr, count),
        localCenters: wasm.f32view(localCentersPtr, count * 3),
        localRadii: wasm.f32view(localRadiiPtr, count)
    };
};

export const transformWorldSpheres = (batch: WorldSphereBatch, count: number): void => cullf.prepareWorldSpheresFromPtrs(batch.centersPtr, batch.radiiPtr, batch.worldPtrsPtr, batch.localCentersPtr, batch.localRadiiPtr, count);

const cullObjects = <T extends { transform: { worldMatrixPtr: number } }>(ctx: RendererContext, objects: T[], sphereOf: (object: T) => CullSphere): T[] => {
    if (!ctx.frustumCullingEnabled || objects.length === 0) { recordFrustumCounts(ctx, objects.length, objects.length); return objects; }
    const batch = allocWorldSpheres(ctx, objects.length);
    const { worldPtrs, localCenters, localRadii } = batch;
    const bounded: T[] = [];
    const unbounded: T[] = [];
    for (const object of objects) {
        const { boundsCenter, boundsRadius } = sphereOf(object);
        if (!(boundsRadius > 0)) { unbounded.push(object); continue; }
        const i = bounded.push(object) - 1;
        const base = i * 3;
        worldPtrs[i] = object.transform.worldMatrixPtr >>> 0;
        localCenters[base + 0] = boundsCenter[0];
        localCenters[base + 1] = boundsCenter[1];
        localCenters[base + 2] = boundsCenter[2];
        localRadii[i] = boundsRadius;
    }
    const visible: T[] = [];
    if (bounded.length > 0) {
        transformWorldSpheres(batch, bounded.length);
        const visibleCount = cullf.spheresFrustum(batch.visiblePtr, batch.centersPtr, batch.radiiPtr, bounded.length, ctx.frustumPlanesPtr);
        const indices = wasm.u32view(batch.visiblePtr, visibleCount);
        for (let i = 0; i < visibleCount; i++) visible.push(bounded[indices[i]]);
    }
    for (const object of unbounded) visible.push(object);
    recordFrustumCounts(ctx, objects.length, visible.length);
    return visible;
};

const getOrderedMeshes = (ctx: RendererContext, scene: Scene): readonly Mesh[] => {
    const order = ctx.meshOrders.get(scene);
    if (order?.revision !== scene.revision) { ctx.meshOrders.set(scene, { revision: scene.revision, meshes: null }); return scene.meshes; }
    order.meshes ??= scene.meshes
        .map((mesh) => ({ mesh, materialId: getObjectId(ctx, mesh.material), vertexSourceId: getObjectId(ctx, getMeshVertexSource(mesh)) }))
        .sort((a, b) => (a.materialId - b.materialId) || (a.vertexSourceId - b.vertexSourceId))
        .map(({ mesh }) => mesh);
    return order.meshes;
};

export const buildDrawLists = (ctx: RendererContext, scene: Scene, camera: Camera): void => {
    ctx.drawItemPoolUsed = 0;
    ctx.opaqueDrawList.length = 0;
    ctx.transparentDrawList.length = 0;
    const candidates = ctx.cullMeshScratch;
    candidates.length = 0;
    for (const mesh of getOrderedMeshes(ctx, scene)) {
        if (mesh.destroyed) continue;
        if (!mesh.visible) continue;
        if (ctx.frustumCullingEnabled) getMeshLocalBoundsSource(mesh);
        candidates.push(mesh);
    }
    const count = candidates.length;
    if (count === 0) return;
    const batch = ctx.frustumCullingEnabled ? allocWorldSpheres(ctx, count) : null;
    let visibleCount = count;
    const store = TransformStore.global();
    if (batch) {
        const { worldPtrs, localCenters, localRadii } = batch;
        for (let i = 0; i < count; i++) {
            const mesh = candidates[i];
            const bounds = getMeshLocalBoundsSource(mesh);
            const lc = bounds.boundsCenter;
            const centerBase = i * 3;
            worldPtrs[i] = mesh.transform.worldMatrixPtr >>> 0;
            localCenters[centerBase + 0] = lc[0];
            localCenters[centerBase + 1] = lc[1];
            localCenters[centerBase + 2] = lc[2];
            localRadii[i] = bounds.boundsRadius;
        }
        transformWorldSpheres(batch, count);
        for (let i = 0; i < count; i++) {
            if (!isSkinnedMesh(ctx, candidates[i])) continue;
            const radius = isSkinnedMeshInFrustum(ctx, candidates[i]) ? Infinity : -1;
            store.f32()[(batch.radiiPtr >>> 2) + i] = radius;
        }
        visibleCount = cullf.spheresFrustum(batch.visiblePtr, batch.centersPtr, batch.radiiPtr, count, ctx.frustumPlanesPtr);
    }
    recordFrustumCounts(ctx, count, visibleCount);
    const storeF32 = store.f32();
    const camWb = (camera.transform.worldMatrixPtr >>> 2);
    const camX = storeF32[camWb + 12];
    const camY = storeF32[camWb + 13];
    const camZ = storeF32[camWb + 14];
    const shadowsActive = ctx.shadowRenderer.activeViewCount > 0;
    let material: Material | null = null, materialId = 0, opaque = false, forceNoDepthWrite = false, materialReceivesShadow = false;
    let pipeline: GPURenderPipeline | null = null, pipelineId = 0, skinned = false, skinned8 = false, mirrored = false, receiveShadow = false;
    let vertexSource: object | null = null, vertexSourceId = 0, geometryId = 0;
    const pushMesh = (mesh: Mesh): void => {
        const geometry = mesh.geometry;
        if (mesh.material !== material) {
            material = mesh.material;
            materialId = getObjectId(ctx, material);
            const opticalTransmission = isOpticallyTransmissiveMaterial(material);
            opaque = material.blendMode === BlendMode.Opaque && !opticalTransmission;
            forceNoDepthWrite = opticalTransmission && material.blendMode !== BlendMode.Opaque;
            materialReceivesShadow = shadowsActive && material instanceof StandardMaterial;
            pipeline = null;
        }
        const meshSkinned = isSkinnedMesh(ctx, mesh);
        const meshSkinned8 = meshSkinned && geometry.hasSkin8Attributes;
        const wb = mesh.transform.worldMatrixPtr >>> 2;
        const meshMirrored = isMirroredWorldMatrix(ctx, storeF32, wb);
        const meshReceivesShadow = materialReceivesShadow && mesh.receiveShadow;
        if (!pipeline || meshSkinned !== skinned || meshSkinned8 !== skinned8 || meshMirrored !== mirrored || meshReceivesShadow !== receiveShadow) {
            skinned = meshSkinned;
            skinned8 = meshSkinned8;
            mirrored = meshMirrored;
            receiveShadow = meshReceivesShadow;
            pipeline = getOrCreatePipeline(ctx, material, false, skinned, skinned8, mirrored, forceNoDepthWrite, receiveShadow);
            pipelineId = getObjectId(ctx, pipeline);
        }
        const meshVertexSource = getMeshVertexSource(mesh);
        if (meshVertexSource !== vertexSource) {
            vertexSource = meshVertexSource;
            geometryId = getObjectId(ctx, geometry);
            vertexSourceId = getObjectId(ctx, vertexSource);
        }
        const item = acquireDrawItem(ctx);
        item.mesh = mesh;
        item.geometry = geometry;
        item.material = material;
        item.pipeline = pipeline;
        item.pipelineId = pipelineId;
        item.materialId = materialId;
        item.geometryId = geometryId;
        item.vertexSourceId = vertexSourceId;
        item.skinned = skinned;
        item.skinned8 = skinned8;
        item.mirrored = mirrored;
        item.receiveShadow = receiveShadow;
        item.sortKey = 0;
        if (opaque) ctx.opaqueDrawList.push(item);
        else {
            const dx = storeF32[wb + 12] - camX;
            const dy = storeF32[wb + 13] - camY;
            const dz = storeF32[wb + 14] - camZ;
            item.sortKey = dx * dx + dy * dy + dz * dz;
            ctx.transparentDrawList.push(item);
        }
    };
    if (!batch) for (let i = 0; i < count; i++) pushMesh(candidates[i]);
    else {
        const visible = wasm.u32view(batch.visiblePtr, visibleCount);
        for (let k = 0; k < visibleCount; k++) pushMesh(candidates[visible[k]]);
    }
    ctx.opaqueDrawList.sort((a, b) => (a.pipelineId - b.pipelineId) || (a.materialId - b.materialId) || (a.vertexSourceId - b.vertexSourceId));
    ctx.transparentDrawList.sort(compareTransparentDrawItems);
};

export const buildPointCloudDrawLists = (ctx: RendererContext, scene: Scene): void => {
    ctx.pointCloudDrawItemPoolUsed = 0;
    ctx.opaquePointCloudDrawList.length = 0;
    ctx.transparentPointCloudDrawList.length = 0;
    ctx.transparentMergedDrawList.length = 0;
    ctx.cullPointCloudScratch.length = 0;
    for (const pc of scene.pointClouds) {
        if (!pc.visible) continue;
        if (pc.pointCount <= 0) continue;
        ctx.cullPointCloudScratch.push(pc);
    }
    if (ctx.cullPointCloudScratch.length === 0) return;
    const visible = cullObjects(ctx, ctx.cullPointCloudScratch, (pc) => pc);
    const storeF32 = TransformStore.global().f32();
    const camBase = ctx.cameraUniformStagingPtr >>> 2;
    const camX = storeF32[camBase + 16];
    const camY = storeF32[camBase + 17];
    const camZ = storeF32[camBase + 18];
    for (const pc of visible) {
        const pipeline = getOrCreatePointCloudPipeline(ctx, pc);
        const pipelineId = getObjectId(ctx, pipeline);
        const cloudId = getObjectId(ctx, pc);
        const item = acquirePointCloudDrawItem(ctx);
        item.cloud = pc;
        item.pipeline = pipeline;
        item.pipelineId = pipelineId;
        item.cloudId = cloudId;
        if (pc.blendMode === BlendMode.Opaque) {
            item.sortKey = 0;
            ctx.opaquePointCloudDrawList.push(item);
        } else {
            const worldBase = pc.transform.worldMatrixPtr >>> 2;
            const cx = pc.boundsCenter[0];
            const cy = pc.boundsCenter[1];
            const cz = pc.boundsCenter[2];
            const cwx = storeF32[worldBase + 0] * cx + storeF32[worldBase + 4] * cy + storeF32[worldBase + 8] * cz + storeF32[worldBase + 12];
            const cwy = storeF32[worldBase + 1] * cx + storeF32[worldBase + 5] * cy + storeF32[worldBase + 9] * cz + storeF32[worldBase + 13];
            const cwz = storeF32[worldBase + 2] * cx + storeF32[worldBase + 6] * cy + storeF32[worldBase + 10] * cz + storeF32[worldBase + 14];
            const dx = cwx - camX;
            const dy = cwy - camY;
            const dz = cwz - camZ;
            item.sortKey = dx * dx + dy * dy + dz * dz;
            ctx.transparentPointCloudDrawList.push(item);
        }
    }
    ctx.opaquePointCloudDrawList.sort((a, b) => a.pipelineId - b.pipelineId || a.cloudId - b.cloudId);
    ctx.transparentPointCloudDrawList.sort(compareTransparentDrawItems);
};

export const buildSplatFieldDrawLists = (ctx: RendererContext, scene: Scene, camera: Camera): void => {
    for (const [sf, state] of ctx.splatFieldSortStates) {
        if (scene.has(sf)) continue;
        destroySplatFieldSortState(ctx, sf, state);
        ctx.splatFieldSortStates.delete(sf);
    }
    ctx.splatFieldDrawItemPoolUsed = 0;
    ctx.transparentSplatFieldDrawList.length = 0;
    ctx.cullSplatFieldScratch.length = 0;
    for (const sf of scene.splatFields) {
        if (!sf.visible) continue;
        if (sf.splatCount <= 0) continue;
        ctx.cullSplatFieldScratch.push(sf);
    }
    if (ctx.cullSplatFieldScratch.length === 0) return;
    const visible = cullObjects(ctx, ctx.cullSplatFieldScratch, (sf) => sf);
    const f32 = TransformStore.global().f32();
    const camX = camera.position[0];
    const camY = camera.position[1];
    const camZ = camera.position[2];
    for (const sf of visible) {
        const pipeline = getOrCreateSplatFieldPipeline(ctx);
        const item = acquireSplatFieldDrawItem(ctx);
        item.field = sf;
        item.pipeline = pipeline;
        item.pipelineId = getObjectId(ctx, pipeline);
        item.fieldId = getObjectId(ctx, sf);
        const worldBase = sf.transform.worldMatrixPtr >>> 2;
        const cx = sf.boundsCenter[0];
        const cy = sf.boundsCenter[1];
        const cz = sf.boundsCenter[2];
        const cwx = f32[worldBase + 0] * cx + f32[worldBase + 4] * cy + f32[worldBase + 8] * cz + f32[worldBase + 12];
        const cwy = f32[worldBase + 1] * cx + f32[worldBase + 5] * cy + f32[worldBase + 9] * cz + f32[worldBase + 13];
        const cwz = f32[worldBase + 2] * cx + f32[worldBase + 6] * cy + f32[worldBase + 10] * cz + f32[worldBase + 14];
        const dx = cwx - camX;
        const dy = cwy - camY;
        const dz = cwz - camZ;
        item.sortKey = dx * dx + dy * dy + dz * dz;
        ctx.transparentSplatFieldDrawList.push(item);
    }
    ctx.transparentSplatFieldDrawList.sort(compareTransparentDrawItems);
};

export const buildGlyphFieldDrawLists = (ctx: RendererContext, scene: Scene, camera: Camera): void => {
    ctx.glyphFieldDrawItemPoolUsed = 0;
    ctx.opaqueGlyphFieldDrawList.length = 0;
    ctx.transparentGlyphFieldDrawList.length = 0;
    ctx.cullGlyphFieldScratch.length = 0;
    for (const gf of scene.glyphFields) {
        if (!gf.visible) continue;
        if (gf.instanceCount <= 0) continue;
        ctx.cullGlyphFieldScratch.push(gf);
    }
    if (ctx.cullGlyphFieldScratch.length === 0) return;
    const visible = cullObjects(ctx, ctx.cullGlyphFieldScratch, (gf) => gf);
    const f32 = TransformStore.global().f32();
    const camX = camera.position[0];
    const camY = camera.position[1];
    const camZ = camera.position[2];
    for (const gf of visible) {
        const geometry = gf.geometry;
        const pipeline = getOrCreateGlyphFieldPipeline(ctx, gf);
        const item = acquireGlyphFieldDrawItem(ctx);
        item.field = gf;
        item.geometry = geometry;
        item.pipeline = pipeline;
        item.pipelineId = getObjectId(ctx, pipeline);
        item.geometryId = getObjectId(ctx, geometry);
        item.fieldId = getObjectId(ctx, gf);
        if (gf.blendMode === BlendMode.Opaque) {
            item.sortKey = 0;
            ctx.opaqueGlyphFieldDrawList.push(item);
        } else {
            const base = gf.transform.worldMatrixPtr >>> 2;
            const dx = f32[base + 12] - camX;
            const dy = f32[base + 13] - camY;
            const dz = f32[base + 14] - camZ;
            item.sortKey = dx * dx + dy * dy + dz * dz;
            ctx.transparentGlyphFieldDrawList.push(item);
        }
    }
    if (ctx.opaqueGlyphFieldDrawList.length > 0) {
        ctx.opaqueGlyphFieldDrawList.sort((a, b) => {
            const d0 = a.pipelineId - b.pipelineId;
            if (d0 !== 0) return d0;
            const d1 = a.geometryId - b.geometryId;
            if (d1 !== 0) return d1;
            return a.fieldId - b.fieldId;
        });
    }
    if (ctx.transparentGlyphFieldDrawList.length > 0) ctx.transparentGlyphFieldDrawList.sort(compareTransparentDrawItems);
};

export const getNodeLinkNodeGeometry = (ctx: RendererContext, mode: NodeLink["nodeGeometryMode"]): Geometry => { if (mode === "cubes") { if (!ctx.nodeLinkCubeGeometry) ctx.nodeLinkCubeGeometry = Geometry.box(1, 1, 1); return ctx.nodeLinkCubeGeometry; } if (!ctx.nodeLinkSphereGeometry) ctx.nodeLinkSphereGeometry = Geometry.sphere(0.5, 16, 12); return ctx.nodeLinkSphereGeometry; };

export const getNodeLinkLinkGeometry = (ctx: RendererContext): Geometry => { if (!ctx.nodeLinkCylinderGeometry) ctx.nodeLinkCylinderGeometry = Geometry.cylinder(1, 1, 1, 14, 1, false); return ctx.nodeLinkCylinderGeometry; };

export const buildNodeLinkDrawLists = (ctx: RendererContext, scene: Scene, camera: Camera): void => {
    ctx.nodeLinkDrawItemPoolUsed = 0;
    ctx.opaqueNodeLinkDrawList.length = 0;
    ctx.transparentNodeLinkDrawList.length = 0;
    ctx.cullNodeLinkScratch.length = 0;
    for (const nl of scene.nodeLinks) {
        if (!nl.visible) continue;
        if (nl.nodeCount <= 0 && nl.edgeCount <= 0) continue;
        ctx.cullNodeLinkScratch.push(nl);
    }
    if (ctx.cullNodeLinkScratch.length === 0) return;
    const ts = TransformStore.global();
    const visible = cullObjects(ctx, ctx.cullNodeLinkScratch, (nl) => nl);
    const camX = camera.position[0];
    const camY = camera.position[1];
    const camZ = camera.position[2];
    const pushItem = (link: NodeLink, passKind: NodeLinkDrawItem["passKind"], geometry: Geometry | null): void => {
        const pipeline = getOrCreateNodeLinkPipeline(ctx, link, passKind);
        const item = acquireNodeLinkDrawItem(ctx);
        item.link = link;
        item.pipeline = pipeline;
        item.pipelineId = getObjectId(ctx, pipeline);
        item.linkId = getObjectId(ctx, link);
        item.passKind = passKind;
        item.geometry = geometry;
        item.geometryId = geometry ? getObjectId(ctx, geometry) : 0;
        const f32 = ts.f32();
        const worldBase = link.transform.worldMatrixPtr >>> 2;
        const cx = link.boundsCenter[0];
        const cy = link.boundsCenter[1];
        const cz = link.boundsCenter[2];
        const cwx = f32[worldBase + 0] * cx + f32[worldBase + 4] * cy + f32[worldBase + 8] * cz + f32[worldBase + 12];
        const cwy = f32[worldBase + 1] * cx + f32[worldBase + 5] * cy + f32[worldBase + 9] * cz + f32[worldBase + 13];
        const cwz = f32[worldBase + 2] * cx + f32[worldBase + 6] * cy + f32[worldBase + 10] * cz + f32[worldBase + 14];
        const dx = cwx - camX;
        const dy = cwy - camY;
        const dz = cwz - camZ;
        item.sortKey = dx * dx + dy * dy + dz * dz;
        if (link.blendMode === BlendMode.Opaque) ctx.opaqueNodeLinkDrawList.push(item);
        else ctx.transparentNodeLinkDrawList.push(item);
    };
    for (const nl of visible) {
        if (nl.nodeCount > 0) {
            if (nl.nodeGeometryMode === "points") pushItem(nl, "node-points", null);
            else pushItem(nl, "node-solid", getNodeLinkNodeGeometry(ctx, nl.nodeGeometryMode));
        }
        if (nl.edgeCount > 0) {
            if (nl.edgeGeometryMode === "lines") pushItem(nl, "edge-lines", null);
            else pushItem(nl, "edge-cylinders", getNodeLinkLinkGeometry(ctx));
        }
    }
    ctx.opaqueNodeLinkDrawList.sort((a, b) => a.pipelineId - b.pipelineId || a.geometryId - b.geometryId || a.linkId - b.linkId);
    ctx.transparentNodeLinkDrawList.sort(compareTransparentDrawItems);
};

export const buildLatticeSpaceDrawLists = (ctx: RendererContext, scene: Scene, camera: Camera): void => {
    for (const [ls, state] of ctx.latticeSpaceSortStates) {
        if (scene.has(ls)) continue;
        destroyLatticeSpaceSortState(ctx, ls, state);
        ctx.latticeSpaceSortStates.delete(ls);
    }
    ctx.latticeSpaceDrawItemPoolUsed = 0;
    ctx.opaqueLatticeSpaceDrawList.length = 0;
    ctx.transparentLatticeSpaceDrawList.length = 0;
    ctx.cullLatticeSpaceScratch.length = 0;
    for (const ls of scene.latticeSpaces) {
        if (ls.visible && ls.drawCellCount > 0 && (ls.hasData || ls.colorMode === "solid")) ctx.cullLatticeSpaceScratch.push(ls);
    }
    const visible = cullObjects(ctx, ctx.cullLatticeSpaceScratch, (ls) => { const { sphereCenter, sphereRadius } = ls.getLocalBounds(); return { boundsCenter: sphereCenter, boundsRadius: sphereRadius }; });
    for (const ls of visible) {
        const pipeline = getOrCreateLatticeSpacePipeline(ctx, ls);
        const item = acquireLatticeSpaceDrawItem(ctx);
        item.space = ls;
        item.pipeline = pipeline;
        item.pipelineId = getObjectId(ctx, pipeline);
        item.spaceId = getObjectId(ctx, ls);
        const bounds = ls.getWorldBounds();
        const dx = bounds.sphereCenter[0] - camera.position[0];
        const dy = bounds.sphereCenter[1] - camera.position[1];
        const dz = bounds.sphereCenter[2] - camera.position[2];
        item.sortKey = dx * dx + dy * dy + dz * dz;
        if (ls.blendMode === BlendMode.Opaque) ctx.opaqueLatticeSpaceDrawList.push(item); else ctx.transparentLatticeSpaceDrawList.push(item);
    }
    ctx.opaqueLatticeSpaceDrawList.sort((a, b) => a.pipelineId - b.pipelineId || a.spaceId - b.spaceId);
    ctx.transparentLatticeSpaceDrawList.sort(compareTransparentDrawItems);
};

export const executeTransparentMergedDrawList = (ctx: RendererContext, pass: GPURenderPassEncoder): void => {
    const families: TransparentDrawItem[][] = [ctx.transparentDrawList, ctx.transparentGlyphFieldDrawList, ctx.transparentPointCloudDrawList, ctx.transparentNodeLinkDrawList, ctx.transparentSplatFieldDrawList, ctx.transparentLatticeSpaceDrawList];
    let populated = 0;
    let single: TransparentDrawItem[] | null = null;
    let total = 0;
    for (const family of families) if (family.length > 0) { populated++; single = family; total += family.length; }
    if (total === 0) return;
    let executionList: TransparentDrawItem[];
    if (populated === 1) { ctx.transparentMergedDrawList.length = 0; executionList = single!; }
    else {
        const merged = ctx.transparentMergedDrawList;
        merged.length = 0;
        const indices = [0, 0, 0, 0, 0, 0];
        while (merged.length < total) {
            let selectedFamily = -1;
            let selected: TransparentDrawItem | null = null;
            for (let familyIndex = 0; familyIndex < families.length; familyIndex++) {
                const candidate = families[familyIndex][indices[familyIndex]];
                if (!candidate) continue;
                if (!selected || compareTransparentDrawItems(candidate, selected) < 0) { selected = candidate; selectedFamily = familyIndex; }
            }
            merged.push(selected!);
            indices[selectedFamily]++;
        }
        executionList = merged;
    }
    let lastPipeline: GPURenderPipeline | null = null;
    let lastMaterial: Material | null = null;
    let lastGeometry: Geometry | null = null;
    let lastVertexSourceId = -1;
    let lastSkinned: boolean = false;
    let lastSkinned8: boolean = false;
    let lastCloud: PointCloud | null = null;
    let lastSplatField: SplatField | null = null;
    let lastGlyph: GlyphField | null = null;
    let lastNodeLink: NodeLink | null = null;
    let lastLatticeSpace: LatticeSpace | null = null;
    for (let i = 0; i < executionList.length; i++) {
        const item = executionList[i];
        if ("space" in item) {
            const drawItem = item as LatticeSpaceDrawItem;
            const space = drawItem.space;
            if (!space.visible || space.drawCellCount <= 0) continue;
            ensureLatticeSpaceBindGroup(ctx, space);
            if (!space.bindGroup) continue;
            if (drawItem.pipeline !== lastPipeline) {
                pass.setPipeline(drawItem.pipeline);
                lastPipeline = drawItem.pipeline;
                lastLatticeSpace = null;
                lastMaterial = null;
                lastGeometry = null;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastNodeLink = null;
            }
            if (space !== lastLatticeSpace) {
                pass.setBindGroup(1, space.bindGroup);
                lastLatticeSpace = space;
            }
            bindModelUniform(ctx, pass, space.transform.worldMatrixPtr as WasmPtr);
            if (space.dimensionCount === 2) pass.draw(6);
            else pass.draw(36, space.drawCellCount);
            continue;
        }
        if ("mesh" in item) {
            const drawItem = item as DrawItem;
            const mesh = drawItem.mesh;
            const geometry = drawItem.geometry;
            const material = drawItem.material;
            if (drawItem.pipeline !== lastPipeline) {
                pass.setPipeline(drawItem.pipeline);
                lastPipeline = drawItem.pipeline;
                lastMaterial = null;
                lastGeometry = null;
                lastVertexSourceId = -1;
                lastSkinned = false;
                lastSkinned8 = false;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastNodeLink = null;
            }
            if (geometry !== lastGeometry) geometry.upload(ctx.device);
            if (material !== lastMaterial) ensureMaterialBindGroup(ctx, material);
            if (material !== lastMaterial) { pass.setBindGroup(1, material.bindGroup!); lastMaterial = material; }
            const vertexSourceChanged = geometry !== lastGeometry || drawItem.vertexSourceId !== lastVertexSourceId || drawItem.skinned !== lastSkinned || drawItem.skinned8 !== lastSkinned8;
            if (vertexSourceChanged) {
                const buffers = getMeshVertexBuffers(mesh, ctx.device, ctx.queue);
                pass.setVertexBuffer(0, buffers.positionBuffer);
                pass.setVertexBuffer(1, buffers.normalBuffer);
                pass.setVertexBuffer(2, geometry.uvBuffer);
                pass.setVertexBuffer(3, geometry.uv1Buffer);
                const standardMaterial = material instanceof StandardMaterial;
                if (standardMaterial) {
                    pass.setVertexBuffer(4, geometry.tangentBuffer);
                    pass.setVertexBuffer(5, buffers.colorBuffer);
                } else pass.setVertexBuffer(4, buffers.colorBuffer);
                if (drawItem.skinned) pass.setVertexBuffer(standardMaterial ? 6 : 5, geometry.skinInfluenceBuffer!);
                if (geometry.isIndexed) pass.setIndexBuffer(geometry.indexBuffer!, "uint32");
                lastGeometry = geometry;
                lastVertexSourceId = drawItem.vertexSourceId;
                lastSkinned = drawItem.skinned;
                lastSkinned8 = drawItem.skinned8;
            } else if (hasMeshMorphRuntime(mesh)) getMeshVertexBuffers(mesh, ctx.device, ctx.queue);
            if (drawItem.skinned) {
                const skin = mesh.skin;
                if (skin) {
                    warmSkinResources(ctx, skin);
                    pass.setBindGroup(2, skin.bindGroup!);
                }
            }
            if (drawItem.receiveShadow) ctx.shadowRenderer.bindReceiver(pass, drawItem.skinned);
            bindModelUniform(ctx, pass, mesh.transform.worldMatrixPtr as WasmPtr);
            if (geometry.isIndexed) pass.drawIndexed(geometry.indexCount);
            else pass.draw(geometry.vertexCount);
            continue;
        }
        if ("field" in item && "geometry" in item) {
            const drawItem = item as GlyphFieldDrawItem;
            const field = drawItem.field;
            const geometry = drawItem.geometry;
            if (!field.visible) continue;
            if (field.instanceCount <= 0) continue;
            ensureGlyphFieldBindGroup(ctx, field);
            if (!field.bindGroup) continue;
            if (drawItem.pipeline !== lastPipeline) {
                pass.setPipeline(drawItem.pipeline);
                lastPipeline = drawItem.pipeline;
                lastMaterial = null;
                lastGeometry = null;
                lastVertexSourceId = -1;
                lastSkinned = false;
                lastSkinned8 = false;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastNodeLink = null;
            }
            if (geometry !== lastGeometry) {
                geometry.upload(ctx.device);
                pass.setVertexBuffer(0, geometry.positionBuffer);
                pass.setVertexBuffer(1, geometry.normalBuffer);
                if (geometry.isIndexed) pass.setIndexBuffer(geometry.indexBuffer!, "uint32");
                lastGeometry = geometry;
            }
            if (field !== lastGlyph) {
                pass.setBindGroup(1, field.bindGroup);
                lastGlyph = field;
                lastCloud = null;
                lastSplatField = null;
                lastMaterial = null;
                lastNodeLink = null;
            }
            bindModelUniform(ctx, pass, field.transform.worldMatrixPtr as WasmPtr);
            if (geometry.isIndexed) pass.drawIndexed(geometry.indexCount, field.instanceCount);
            else pass.draw(geometry.vertexCount, field.instanceCount);
            continue;
        }
        if ("cloud" in item) {
            const drawItem = item as PointCloudDrawItem;
            const cloud = drawItem.cloud;
            if (!cloud.visible) continue;
            if (cloud.pointCount <= 0) continue;
            ensurePointCloudBindGroup(ctx, cloud);
            if (!cloud.bindGroup) continue;
            if (drawItem.pipeline !== lastPipeline) {
                pass.setPipeline(drawItem.pipeline);
                lastPipeline = drawItem.pipeline;
                lastMaterial = null;
                lastGeometry = null;
                lastVertexSourceId = -1;
                lastSkinned = false;
                lastSkinned8 = false;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastNodeLink = null;
            }
            if (cloud !== lastCloud) {
                pass.setBindGroup(1, cloud.bindGroup);
                lastCloud = cloud;
                lastSplatField = null;
                lastGlyph = null;
                lastMaterial = null;
                lastNodeLink = null;
            }
            bindModelUniform(ctx, pass, cloud.transform.worldMatrixPtr as WasmPtr);
            pass.draw(6, cloud.pointCount);
            continue;
        }
        if ("field" in item && !("geometry" in item)) {
            const drawItem = item as SplatFieldDrawItem;
            const field = drawItem.field;
            if (!field.visible) continue;
            if (field.splatCount <= 0) continue;
            ensureSplatFieldBindGroup(ctx, field);
            if (!field.bindGroup) continue;
            if (drawItem.pipeline !== lastPipeline) {
                pass.setPipeline(drawItem.pipeline);
                lastPipeline = drawItem.pipeline;
                lastMaterial = null;
                lastGeometry = null;
                lastVertexSourceId = -1;
                lastSkinned = false;
                lastSkinned8 = false;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastNodeLink = null;
            }
            if (field !== lastSplatField) {
                pass.setBindGroup(1, field.bindGroup);
                lastSplatField = field;
                lastCloud = null;
                lastGlyph = null;
                lastMaterial = null;
                lastNodeLink = null;
            }
            bindModelUniform(ctx, pass, field.transform.worldMatrixPtr as WasmPtr);
            pass.draw(6, field.splatCount);
            continue;
        }
        if ("link" in item) {
            const drawItem = item as NodeLinkDrawItem;
            const link = drawItem.link;
            ensureNodeLinkBindGroup(ctx, link);
            if (!link.bindGroup) continue;
            if (drawItem.pipeline !== lastPipeline) {
                pass.setPipeline(drawItem.pipeline);
                lastPipeline = drawItem.pipeline;
                lastMaterial = null;
                lastGeometry = null;
                lastVertexSourceId = -1;
                lastSkinned = false;
                lastSkinned8 = false;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastNodeLink = null;
            }
            if (drawItem.geometry && drawItem.geometry !== lastGeometry) {
                drawItem.geometry.upload(ctx.device);
                pass.setVertexBuffer(0, drawItem.geometry.positionBuffer);
                pass.setVertexBuffer(1, drawItem.geometry.normalBuffer);
                if (drawItem.geometry.isIndexed) pass.setIndexBuffer(drawItem.geometry.indexBuffer!, "uint32");
                lastGeometry = drawItem.geometry;
            }
            if (link !== lastNodeLink) {
                pass.setBindGroup(1, link.bindGroup);
                lastNodeLink = link;
                lastCloud = null;
                lastSplatField = null;
                lastGlyph = null;
                lastMaterial = null;
            }
            bindModelUniform(ctx, pass, link.transform.worldMatrixPtr as WasmPtr);
            if (drawItem.passKind === "node-points") {
                pass.draw(6, link.nodeCount);
            } else if (drawItem.passKind === "edge-lines") {
                pass.draw(2, link.edgeCount);
            } else if (drawItem.passKind === "node-solid") {
                if (!drawItem.geometry) continue;
                if (drawItem.geometry.isIndexed) pass.drawIndexed(drawItem.geometry.indexCount, link.nodeCount);
                else pass.draw(drawItem.geometry.vertexCount, link.nodeCount);
            } else {
                if (!drawItem.geometry) continue;
                if (drawItem.geometry.isIndexed) pass.drawIndexed(drawItem.geometry.indexCount, link.edgeCount);
                else pass.draw(drawItem.geometry.vertexCount, link.edgeCount);
            }
            continue;
        }
    }
};
