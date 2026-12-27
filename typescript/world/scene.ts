/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { Mesh } from "./mesh";
import type { PointCloud } from "./pointcloud";
import type { GlyphField } from "./glyphfield";
import type { NodeLink } from "./nodelink";
import type { SplatField } from "./splatfield";
import type { LatticeSpace } from "./latticespace";
import type { Color } from "../graphics/material";
import type { Light, AmbientLight } from "./light";
import { Transform, TransformStore } from "../core/transform";
import { boundsf, driver, wasm, type WasmPtr, type WasmSlice } from "../wasm";
import { boundsFromBox, emptyBounds, transformBounds, type Bounds3 } from "./bounds";

export type SceneObjectKind = "mesh" | "pointcloud" | "glyphfield" | "nodelink" | "splatfield" | "latticespace";

export type SceneObjectMap = {
    mesh: Mesh;
    pointcloud: PointCloud;
    glyphfield: GlyphField;
    nodelink: NodeLink;
    splatfield: SplatField;
    latticespace: LatticeSpace;
};

export type SceneDescriptor = {
    background?: Color;
};

export type SceneBoundsOptions = {
    visibleOnly?: boolean;
};

export type SceneTraverseOptions<K extends SceneObjectKind = SceneObjectKind> = {
    kind?: K;
    visibleOnly?: boolean;
};

const SCENE_OBJECT_KINDS: readonly SceneObjectKind[] = ["mesh", "pointcloud", "glyphfield", "nodelink", "splatfield", "latticespace"];

export abstract class SceneObject {
    abstract readonly kind: SceneObjectKind;
    readonly transform: Transform = new Transform();
    name: string | null = null;
    visible: boolean = true;
    private _destroyed: boolean = false;
    private _scenes: Set<Scene> | null = null;

    get destroyed(): boolean {
        return this._destroyed;
    }

    abstract getLocalBounds(): Bounds3;

    getWorldBounds(): Bounds3 {
        return transformBounds(this.getLocalBounds(), this.transform.worldMatrix);
    }

    getBounds(): Bounds3 {
        return this.getWorldBounds();
    }

    destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        if (this._scenes) for (const scene of [...this._scenes]) scene.remove(this);
        this.disposeResources();
        this.transform.dispose();
    }

    protected getLocalBoxPtr(): WasmPtr {
        return 0;
    }

    protected markScenesChanged(): void {
        if (this._scenes) for (const scene of this._scenes) scene["_revision"]++;
    }

    protected abstract disposeResources(): void;
}

export class Scene {
    private readonly _objects: { [K in SceneObjectKind]: SceneObjectMap[K][] } = { mesh: [], pointcloud: [], glyphfield: [], nodelink: [], splatfield: [], latticespace: [] };
    private readonly _removed: Record<SceneObjectKind, Set<SceneObject>> = { mesh: new Set(), pointcloud: new Set(), glyphfield: new Set(), nodelink: new Set(), splatfield: new Set(), latticespace: new Set() };
    private _revision: number = 0;
    private _lights: Light[] = [];
    private _background: Color;
    static readonly MAX_LIGHTS = 8;

    constructor(descriptor: SceneDescriptor = {}) {
        this._background = descriptor.background ?? [0, 0, 0];
    }

    get background(): Color {
        return this._background;
    }

    set background(value: Color) {
        this._background = value;
    }

    get revision(): number {
        return this._revision;
    }

    get meshes(): readonly Mesh[] {
        return this.objectsOf("mesh");
    }

    get pointClouds(): readonly PointCloud[] {
        return this.objectsOf("pointcloud");
    }

    get glyphFields(): readonly GlyphField[] {
        return this.objectsOf("glyphfield");
    }

    get nodeLinks(): readonly NodeLink[] {
        return this.objectsOf("nodelink");
    }

    get splatFields(): readonly SplatField[] {
        return this.objectsOf("splatfield");
    }

    get latticeSpaces(): readonly LatticeSpace[] {
        return this.objectsOf("latticespace");
    }

    add(object: SceneObjectMap[SceneObjectKind]): this {
        if (object.destroyed) throw new Error(`Scene: cannot add a destroyed ${object.kind}.`);
        const scenes = object["_scenes"] ??= new Set();
        if (scenes.has(this)) return this;
        if (this._removed[object.kind].has(object)) this.flushRemoved(object.kind);
        (this._objects[object.kind] as SceneObject[]).push(object);
        scenes.add(this);
        this._revision++;
        return this;
    }

    remove(object: SceneObject): this {
        if (!object["_scenes"]?.delete(this)) return this;
        this._removed[object.kind].add(object);
        this._revision++;
        return this;
    }

    has(object: SceneObject): boolean {
        return object["_scenes"]?.has(this) ?? false;
    }

    clear(kind?: SceneObjectKind): this {
        for (const k of kind ? [kind] : SCENE_OBJECT_KINDS) this.detachAll(k);
        return this;
    }

    get lights(): readonly Light[] {
        return this._lights;
    }

    addLight(light: Light): this {
        if (!this._lights.includes(light)) {
            if (this._lights.length >= Scene.MAX_LIGHTS && light.type !== "ambient") console.warn(`Scene: Maximum of ${Scene.MAX_LIGHTS} non-ambient lights supported.`);
            this._lights.push(light);
        }
        return this;
    }

    removeLight(light: Light): this {
        const idx = this._lights.indexOf(light);
        if (idx !== -1) this._lights.splice(idx, 1);
        return this;
    }

    clearLights(): this {
        this._lights = [];
        return this;
    }

    findByName<K extends SceneObjectKind = SceneObjectKind>(name: string, kind?: K): SceneObjectMap[K] | undefined {
        for (const k of kind ? [kind] : SCENE_OBJECT_KINDS as readonly K[]) {
            const object = this.objectsOf(k).find((candidate) => candidate.name === name);
            if (object) return object;
        }
        return undefined;
    }

    findAllByName<K extends SceneObjectKind = SceneObjectKind>(name: string, kind?: K): SceneObjectMap[K][] {
        const out: SceneObjectMap[K][] = [];
        for (const k of kind ? [kind] : SCENE_OBJECT_KINDS as readonly K[]) for (const object of this.objectsOf(k)) if (object.name === name) out.push(object);
        return out;
    }

    traverse<K extends SceneObjectKind = SceneObjectKind>(callback: (object: SceneObjectMap[K]) => void, options: SceneTraverseOptions<K> = {}): void {
        const { kind, visibleOnly = false } = options;
        for (const k of kind ? [kind] : SCENE_OBJECT_KINDS as readonly K[]) for (const object of this.objectsOf(k)) if (!visibleOnly || object.visible) callback(object);
    }

    get enabledLights(): Light[] {
        return this._lights.filter(l => l.enabled);
    }

    getAmbientColor(): Color {
        const ambient = this._lights.find((l): l is AmbientLight => l.type === "ambient" && l.enabled);
        if (ambient) {
            return [
                ambient.color[0] * ambient.intensity,
                ambient.color[1] * ambient.intensity,
                ambient.color[2] * ambient.intensity
            ];
        }
        return [0, 0, 0];
    }

    getLightingData(): { ambient: Color; lights: Light[] } {
        const ambient = this.getAmbientColor();
        const lights = this.enabledLights.filter(l => l.type !== "ambient").slice(0, Scene.MAX_LIGHTS);
        return { ambient, lights };
    }

    getBounds(options: SceneBoundsOptions = {}): Bounds3 {
        const visibleOnly = options.visibleOnly ?? true;
        const total = SCENE_OBJECT_KINDS.reduce((sum, kind) => sum + this.objectsOf(kind).length, 0);
        if (total === 0) return emptyBounds();
        Transform.updateAll();
        const { worldPtr } = TransformStore.global();
        const memory = driver.heap.allocF64(6 + total);
        const pairsPtr = memory.ptr + 48;
        let boxes: WasmSlice<Float64Array> | null = null;
        try {
            const copied: { index: number; bounds: Bounds3 }[] = [];
            let pairs = wasm.u32view(pairsPtr, total * 2), count = 0, partial = false, first: SceneObject | null = null;
            for (const kind of SCENE_OBJECT_KINDS) for (const object of this.objectsOf(kind) as SceneObject[]) {
                if (visibleOnly && !object.visible) continue;
                const boxPtr = object["getLocalBoxPtr"]();
                if (!boxPtr) {
                    const bounds = object.getLocalBounds();
                    partial ||= bounds.partial;
                    if (bounds.empty) continue;
                    copied.push({ index: count, bounds });
                }
                if (pairs.length === 0) pairs = wasm.u32view(pairsPtr, total * 2);
                const { transform } = object;
                pairs[count * 2] = transform.disposed ? transform.worldMatrixPtr : worldPtr + transform.index * 64;
                pairs[count * 2 + 1] = boxPtr;
                first ??= object;
                count++;
            }
            if (!first) return emptyBounds(partial);
            if (count === 1) return { ...first.getWorldBounds(), partial };
            if (copied.length > 0) {
                boxes = driver.heap.allocF64(copied.length * 6);
                const view = boxes.view();
                pairs = wasm.u32view(pairsPtr, total * 2);
                for (let i = 0; i < copied.length; i++) {
                    const { index, bounds } = copied[i];
                    view.set(bounds.boxMin, i * 6);
                    view.set(bounds.boxMax, i * 6 + 3);
                    pairs[index * 2 + 1] = boxes.ptr + i * 48;
                }
            }
            boundsf.worldUnion(memory.ptr, pairsPtr, count);
            const box = memory.view();
            return boundsFromBox([box[0], box[1], box[2]], [box[3], box[4], box[5]], partial);
        } finally {
            boxes?.free();
            memory.free();
        }
    }

    destroy(): void {
        for (const kind of SCENE_OBJECT_KINDS) for (const object of this.detachAll(kind)) object.destroy();
        this._lights = [];
    }

    private objectsOf<K extends SceneObjectKind>(kind: K): SceneObjectMap[K][] {
        if (this._removed[kind].size > 0) this.flushRemoved(kind);
        return this._objects[kind];
    }

    private flushRemoved(kind: SceneObjectKind): void {
        const objects: SceneObject[] = this._objects[kind];
        const removed = this._removed[kind];
        if (removed.size <= 8) for (const object of removed) objects.splice(objects.indexOf(object), 1);
        else {
            let count = 0;
            for (const object of objects) if (!removed.has(object)) objects[count++] = object;
            objects.length = count;
        }
        removed.clear();
    }

    private detachAll(kind: SceneObjectKind): readonly SceneObject[] {
        const objects = this.objectsOf(kind);
        if (objects.length === 0) return objects;
        this._objects[kind] = [];
        for (const object of objects) object["_scenes"]!.delete(this);
        this._revision++;
        return objects;
    }
}
