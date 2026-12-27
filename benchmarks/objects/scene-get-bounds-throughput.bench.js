/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

export default {
    name: "scene-get-bounds-throughput",
    subsystem: "objects",
    type: "throughput",
    unit: "objects/s",
    description: "Scene.getBounds() throughput for many meshes that share a few geometries and have varied positions and scales.",
    sizes: { quick: [1_024, 8_192], full: [8_192, 65_536] },
    gpu: false,
    setup({ WasmGPU }, size) {
        const { Geometry, Mesh, Scene, UnlitMaterial } = WasmGPU;
        const geometries = [Geometry.box(1, 1, 1), Geometry.sphere(0.5, 16, 8), Geometry.cylinder(0.5, 0.25, 1, 16), Geometry.torus(0.5, 0.2, 8, 16)];
        const material = new UnlitMaterial();
        const scene = new Scene(), side = Math.ceil(Math.cbrt(size));
        for (let i = 0; i < size; i++) {
            const geometry = geometries[i % geometries.length];
            if (i >= geometries.length) geometry.retain();
            if (i > 0) material.retain();
            const mesh = new Mesh(geometry, material);
            mesh.transform.setPosition((i % side) * 2, (Math.floor(i / side) % side) * 2, Math.floor(i / (side * side)) * 2);
            mesh.transform.setScale(0.5 + (i % 7) * 0.25, 0.5 + (i % 5) * 0.25, 0.5 + (i % 3) * 0.25);
            scene.add(mesh);
        }
        scene.getBounds();
        return { scene };
    },
    run(state) {
        const bounds = state.scene.getBounds();
        if (bounds.empty) throw new Error("Scene bounds must not be empty.");
    },
    operations(size) { return size; },
    workload(size) { return { sceneMeshesBounded: size, sharedGeometries: 4 }; },
    teardown(state) { state.scene.destroy(); }
};
