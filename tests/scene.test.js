/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import assert from "./utils/assert.js";
import { createApproxHelpers, setupTest } from "./utils/helpers.js";
import { initWebAssembly, Scene, SceneObject, Transform, TransformStore, Mesh, Geometry, UnlitMaterial, PointCloud, GlyphField, NodeLink, SplatField, LatticeSpace, importGltf, unionBounds, emptyBounds, wasm } from "../release/WasmGPU.js";

const { arraysApproxEqual, numberApproxEqual } = createApproxHelpers();

await setupTest({ initWebAssembly });

const factories = {
    mesh: () => new Mesh(Geometry.box(1, 2, 3), new UnlitMaterial()),
    pointcloud: () => new PointCloud({ data: new Float32Array([-1, -2, 0, 1, 3, 1, 2, 1]), scaleTransform: { componentCount: 4, componentIndex: 3, stride: 4, offset: 0 } }),
    glyphfield: () => new GlyphField({ geometry: Geometry.box(0.5, 0.5, 0.5), instanceCount: 2, positions: new Float32Array([0, 0, 0, 0, 2, 1, -1, 0]), rotations: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1]), scales: new Float32Array([1, 1, 1, 0, 2, 1, 1, 0]), scaleTransform: { componentCount: 4, componentIndex: 0, stride: 4, offset: 0 } }),
    nodelink: () => new NodeLink({ nodePositions: new Float32Array([0, 0, 0, 1, 2, 3]), edges: new Uint16Array([0, 1]) }),
    splatfield: () => new SplatField({ positions: new Float32Array([0, 0, 0, 1, 1, -2]), scales: new Float32Array([0.5, 0.5, 0.5, 0.25, 0.5, 0.75]) }),
    latticespace: () => new LatticeSpace({ dimensions: [2, 3], data: new Float32Array(6), origin: [1, 0, 0] })
};
const kinds = Object.keys(factories);
const arrays = { mesh: "meshes", pointcloud: "pointClouds", glyphfield: "glyphFields", nodelink: "nodeLinks", splatfield: "splatFields", latticespace: "latticeSpaces" };
const make = (kind, name = null) => { const object = factories[kind](); object.name = name; return object; };
const expectedBounds = (scene, visibleOnly = true) => {
    const all = [];
    scene.traverse((object) => all.push(object.getWorldBounds()), { visibleOnly });
    return all.reduce(unionBounds, emptyBounds());
};
const assertBounds = (scene, message, visibleOnly = true) => {
    const actual = scene.getBounds({ visibleOnly }), expected = expectedBounds(scene, visibleOnly);
    for (const key of ["boxMin", "boxMax", "sphereCenter"]) arraysApproxEqual(actual[key], expected[key], 1e-9, `${message}: ${key}`);
    numberApproxEqual(actual.sphereRadius, expected.sphereRadius, 1e-9, `${message}: sphereRadius`);
    assert.equal(actual.empty, expected.empty, `${message}: empty`);
    assert.equal(actual.partial, expected.partial, `${message}: partial`);
    return actual;
};

// 1) Every kind of object leaves all of its scenes when destroyed, and cannot be added again.
{
    const baseTransformCount = TransformStore.global().count;
    for (const kind of kinds) for (const sceneCount of [1, 2]) {
        const scenes = Array.from({ length: sceneCount }, () => new Scene());
        const object = make(kind), kept = make(kind);
        assert.ok(object instanceof SceneObject);
        assert.equal(object.kind, kind);
        for (const scene of scenes) scene.add(object).add(kept);
        object.destroy();
        assert.equal(object.destroyed, true);
        assert.equal(object.transform.disposed, true);
        for (const scene of scenes) {
            assert.equal(scene.has(object), false, `A destroyed ${kind} must leave every scene`);
            assert.deepEqual(scene[arrays[kind]].length, 1);
            assert.equal(scene[arrays[kind]][0], kept);
            assertBounds(scene, `After destroying a ${kind}`);
            const { revision } = scene;
            object.destroy();
            assert.equal(scene.revision, revision, "Repeated destruction must do nothing");
            assert.throws(() => scene.add(object), new RegExp(`destroyed ${kind}`));
            scene.remove(object);
            assert.equal(scene.revision, revision);
        }
        kept.destroy();
        for (const scene of scenes) assert.equal(scene.getBounds().empty, true);
    }
    assert.equal(TransformStore.global().count, baseTransformCount, "Destroyed objects must release their transforms");
}

// 2) One set of members covers every kind, with optional kind and visibility filters.
{
    const scene = new Scene();
    const shown = Object.fromEntries(kinds.map((kind) => [kind, make(kind, "shared")]));
    const hidden = Object.fromEntries(kinds.map((kind) => [kind, make(kind, `hidden-${kind}`)]));
    for (const kind of kinds) hidden[kind].visible = false;
    for (const kind of [...kinds].reverse()) assert.equal(scene.add(shown[kind]).add(hidden[kind]).add(shown[kind]), scene);
    const collect = (options) => { const out = []; scene.traverse((object) => out.push(object), options); return out; };
    assert.deepEqual(collect().map((object) => object.kind), kinds.flatMap((kind) => [kind, kind]), "Traversal must group objects by kind");
    assert.deepEqual(collect({ visibleOnly: true }).map((object) => object.name), kinds.map(() => "shared"));
    assert.equal(scene.findByName("shared"), shown.mesh);
    assert.equal(scene.findByName("missing"), undefined);
    assert.equal(scene.findAllByName("shared").length, kinds.length);
    for (const kind of kinds) {
        assert.equal(scene[arrays[kind]].length, 2, "Adding an object twice must not duplicate it");
        assert.equal(scene.has(shown[kind]), true);
        assert.equal(scene.findByName("shared", kind), shown[kind]);
        assert.equal(scene.findByName(`hidden-${kind}`), hidden[kind]);
        assert.equal(scene.findByName("shared", kinds.find((other) => other !== kind)) === shown[kind], false);
        assert.equal(scene.findAllByName("shared", kind).length, 1);
        assert.equal(collect({ kind }).length, 2);
        assert.equal(collect({ kind, visibleOnly: true })[0], shown[kind]);
        assert.equal(collect({ kind, visibleOnly: true }).length, 1);
    }
    for (const kind of kinds) {
        scene.remove(hidden[kind]);
        assert.equal(scene.has(hidden[kind]), false);
        assert.equal(scene[arrays[kind]].length, 1);
        assert.equal(scene.clear(kind), scene);
        assert.equal(scene[arrays[kind]].length, 0);
        assert.equal(scene.has(shown[kind]), false);
        assert.equal(shown[kind].destroyed, false, "Clearing must not destroy objects");
        scene.add(shown[kind]);
    }
    scene.clear();
    assert.equal(collect().length, 0);
    for (const kind of kinds) scene.add(shown[kind]).add(hidden[kind]);
    scene.destroy();
    for (const kind of kinds) assert.ok(shown[kind].destroyed && hidden[kind].destroyed);
    assert.equal(collect().length, 0);
}

// 3) The revision changes only when membership or a mesh material changes.
{
    const scene = new Scene();
    const mesh = make("mesh"), cloud = make("pointcloud");
    let { revision } = scene;
    const changed = (action, expected, message) => { action(); assert.equal(scene.revision !== revision, expected, message); ({ revision } = scene); };
    changed(() => scene.add(mesh), true, "add");
    changed(() => scene.add(mesh), false, "repeated add");
    changed(() => scene.add(cloud), true, "add another kind");
    changed(() => { mesh.visible = false; mesh.name = "renamed"; mesh.transform.setPosition(1, 2, 3); }, false, "visibility, name, and transform");
    changed(() => { scene.getBounds(); scene.traverse(() => {}); scene.findByName("renamed"); }, false, "queries");
    changed(() => mesh.setMaterial(new UnlitMaterial()), true, "material replacement");
    changed(() => scene.remove(cloud), true, "remove");
    changed(() => scene.remove(cloud), false, "repeated remove");
    changed(() => scene.clear("pointcloud"), false, "clear an empty kind");
    changed(() => scene.clear(), true, "clear");
    changed(() => mesh.setMaterial(new UnlitMaterial()), false, "material replacement outside the scene");
    mesh.destroy();
    cloud.destroy();
}

// 4) Scene bounds equal the union of every object's world bounds.
{
    const scene = new Scene();
    assert.deepEqual(scene.getBounds(), emptyBounds());
    const parent = new Transform();
    parent.setPosition(-4, 2, 1).setRotationFromEuler(0.2, 0.4, -0.3);
    const objects = [];
    for (const [i, kind] of [...kinds, ...kinds].entries()) {
        const object = make(kind);
        object.transform.setPosition(i * 3 - 10, Math.sin(i) * 5, i % 4);
        object.transform.setRotation(...[0.1 * i, 0.3, -0.2, 1].map((v) => v / Math.hypot(0.1 * i, 0.3, -0.2, 1)));
        object.transform.setScale(i % 2 ? -1.5 : 0.5, 1 + i * 0.25, i % 3 ? 2 : -0.75);
        if (i % 3 === 0) object.transform.setParent(parent);
        object.visible = i % 5 !== 4;
        objects.push(object);
        scene.add(object);
        assertBounds(scene, `With ${i + 1} objects`);
        assertBounds(scene, `With ${i + 1} objects, including hidden ones`, false);
    }
    objects[1].transform.setPosition(500, -20, 7);
    assert.ok(assertBounds(scene, "After moving an object").boxMax[0] > 490, "A transform changed just before the call must count");
    parent.setPosition(0, 900, 0);
    assert.ok(assertBounds(scene, "After moving a parent").boxMax[1] > 890);
    for (const object of objects) object.visible = false;
    assert.deepEqual(scene.getBounds(), emptyBounds(), "A scene with only hidden objects has empty bounds");
    objects[3].visible = true;
    assert.deepEqual(scene.getBounds(), objects[3].getWorldBounds(), "One contributor keeps its own bounds");

    for (const object of objects) object.visible = true;
    const late = make("mesh");
    scene.add(late);
    const originalAllocF64 = wasm.allocF64;
    let allocations = 0;
    wasm.allocF64 = (len) => { const ptr = originalAllocF64(len); wasm.memory().grow(0); allocations++; return ptr; };
    try { assertBounds(scene, "While allocations detach memory views"); } finally { wasm.allocF64 = originalAllocF64; }
    assert.equal(allocations, 3, "Scratch memory, a new geometry slot, and the copied boxes must all allocate during the call");

    scene.clear();
    for (const object of [...objects, late]) object.destroy();
    parent.dispose();
}

// 5) Partial and morphed bounds reach the scene.
{
    const scene = new Scene();
    const known = make("mesh"), other = make("mesh");
    const unknown = make("pointcloud");
    unknown.getLocalBounds = () => emptyBounds(true);
    other.transform.setPosition(3, 0, 0);
    scene.add(unknown);
    assert.deepEqual(scene.getBounds(), emptyBounds(true), "Only unknown bounds are empty and partial");
    scene.add(known);
    assert.equal(assertBounds(scene, "Unknown and one known object").partial, true);
    scene.add(other);
    assert.equal(assertBounds(scene, "Unknown and two known objects").partial, true);
    scene.destroy();

    const morphData = new Float32Array([-1, -1, 0, 1, -1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0]);
    const morph = importGltf({
        json: {
            asset: { version: "2.0" },
            buffers: [{ byteLength: 72 }],
            bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: 36 }, { buffer: 0, byteOffset: 36, byteLength: 36 }],
            accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: "VEC3" }, { bufferView: 1, componentType: 5126, count: 3, type: "VEC3" }],
            meshes: [{ primitives: [{ attributes: { POSITION: 0 }, targets: [{ POSITION: 1 }] }], weights: [1] }],
            nodes: [{ mesh: 0 }], scenes: [{ nodes: [0] }], scene: 0
        },
        buffers: [morphData.buffer], resourceBaseUrl: ""
    }, { addToScene: false, computeMissingNormals: true });
    const morphed = new Scene().add(morph.meshes[0]).add(make("mesh"));
    numberApproxEqual(assertBounds(morphed, "Morphed mesh").boxMax[1], 7, 1e-6);
    morph.destroy();
    assert.equal(morphed.meshes.length, 1);
    morphed.destroy();
}
