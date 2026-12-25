/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { assert, captureValidationError } from "../utils";
import { normalizeBindGroupLayout, normalizeBindGroupResources } from "../wgsl/interop";
import type { BindGroupLayoutDescriptor, BindGroupResources } from "../wgsl/interop";

export type ComputePipelineDescriptor = {
    label?: string;
    code: string;
    entryPoint?: string;
    constants?: Record<string, number>;
    bindGroups?: BindGroupLayoutDescriptor[];
};

type CompiledPipeline = { pipeline: GPUComputePipeline; bindGroupLayouts: GPUBindGroupLayout[] };

const preparePipeline = (device: GPUDevice, desc: ComputePipelineDescriptor): { descriptor: GPUComputePipelineDescriptor; bindGroupLayouts: GPUBindGroupLayout[] } => {
    const module = device.createShaderModule({ code: desc.code });
    const bindGroupLayouts = (desc.bindGroups ?? []).map((group, index) => {
        const normalized = normalizeBindGroupLayout(group, `ComputePipeline bind group ${index}`);
        return device.createBindGroupLayout({ label: normalized.label, entries: normalized.entries });
    });
    const descriptor: GPUComputePipelineDescriptor = {
        label: desc.label,
        layout: bindGroupLayouts.length > 0 ? device.createPipelineLayout({ bindGroupLayouts }) : "auto",
        compute: { module, entryPoint: desc.entryPoint ?? "main", constants: desc.constants }
    };
    return { descriptor, bindGroupLayouts };
};

const compilePipeline = (device: GPUDevice, desc: ComputePipelineDescriptor): CompiledPipeline => {
    const { descriptor, bindGroupLayouts } = preparePipeline(device, desc);
    return { pipeline: device.createComputePipeline(descriptor), bindGroupLayouts };
};

export class ComputePipeline {
    readonly device: GPUDevice;
    readonly shaderCode: string;
    readonly entryPoint: string;
    readonly constants: Record<string, number> | undefined;
    readonly pipeline: GPUComputePipeline;
    readonly bindGroupLayouts: GPUBindGroupLayout[];
    readonly label: string | null;

    constructor(device: GPUDevice, desc: ComputePipelineDescriptor, compiled: CompiledPipeline = compilePipeline(device, desc)) {
        this.device = device;
        this.shaderCode = desc.code;
        this.entryPoint = desc.entryPoint ?? "main";
        this.constants = desc.constants;
        this.label = desc.label ?? null;
        this.pipeline = compiled.pipeline;
        this.bindGroupLayouts = compiled.bindGroupLayouts;
    }

    static async create(device: GPUDevice, desc: ComputePipelineDescriptor): Promise<ComputePipeline> {
        const snapshot: ComputePipelineDescriptor = { ...desc, constants: desc.constants && { ...desc.constants } };
        const { value: { descriptor, bindGroupLayouts }, error } = captureValidationError(device, () => preparePipeline(device, snapshot));
        let pipeline: GPUComputePipeline;
        try { pipeline = await device.createComputePipelineAsync(descriptor); }
        catch (cause) { throw new Error(`ComputePipeline${snapshot.label ? ` "${snapshot.label}"` : ""}: ${(await error)?.message ?? (cause as Error).message}`, { cause }); }
        return new ComputePipeline(device, snapshot, { pipeline, bindGroupLayouts });
    }

    getBindGroupLayout(groupIndex: number): GPUBindGroupLayout {
        if (this.bindGroupLayouts.length > 0) {
            const layout = this.bindGroupLayouts[groupIndex];
            assert(!!layout, `Bind group layout ${groupIndex} not found (pipeline has ${this.bindGroupLayouts.length} explicit groups)`);
            return layout;
        }
        return this.pipeline.getBindGroupLayout(groupIndex);
    }

    createBindGroup(groupIndex: number, resources: BindGroupResources, label?: string): GPUBindGroup {
        const layout = this.getBindGroupLayout(groupIndex);
        const entries = normalizeBindGroupResources(resources, `ComputePipeline bind group ${groupIndex}`);
        return this.device.createBindGroup({ label, layout, entries });
    }
}
