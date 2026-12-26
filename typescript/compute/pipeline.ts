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

type PipelineSettled = Promise<Error | null>;

export interface ComputePipelineSource {
    get(key: string, describe: () => ComputePipelineDescriptor): ComputePipeline;
}

const MAX_CONCURRENT_COMPILES = 16;

export class ComputePipelineCache implements ComputePipelineSource {
    private readonly device: GPUDevice;
    private readonly pipelines: Map<string, ComputePipeline> = new Map();
    private readonly pending: Map<string, PipelineSettled> = new Map();
    private readonly waiting: Array<() => void> = [];
    private active: number = 0;
    private _destroyed: boolean = false;

    constructor(device: GPUDevice) {
        this.device = device;
    }

    get destroyed(): boolean {
        return this._destroyed;
    }

    get(key: string, describe: () => ComputePipelineDescriptor): ComputePipeline {
        let pipeline = this.pipelines.get(key);
        if (!pipeline) { pipeline = new ComputePipeline(this.device, describe()); this.pipelines.set(key, pipeline); }
        return pipeline;
    }

    request(key: string, describe: () => ComputePipelineDescriptor): PipelineSettled | null {
        if (this.pipelines.has(key)) return null;
        let settled = this.pending.get(key);
        if (!settled) {
            settled = this.compile(key, describe).then(() => null, (error: Error) => error).finally(() => this.pending.delete(key));
            this.pending.set(key, settled);
        }
        return settled;
    }

    destroy(): void {
        this._destroyed = true;
        this.pipelines.clear();
    }

    private async compile(key: string, describe: () => ComputePipelineDescriptor): Promise<void> {
        if (this.active < MAX_CONCURRENT_COMPILES) this.active++;
        else await new Promise<void>((resolve) => this.waiting.push(resolve));
        try {
            if (this._destroyed || this.pipelines.has(key)) return;
            const pipeline = await ComputePipeline.create(this.device, describe());
            if (!this._destroyed && !this.pipelines.has(key)) this.pipelines.set(key, pipeline);
        } finally {
            const next = this.waiting.shift();
            if (next) next();
            else this.active--;
        }
    }
}

const PLACEHOLDER = { createBindGroup: () => null } as unknown as ComputePipeline;

export class ComputePipelineRecorder implements ComputePipelineSource {
    readonly requests: Set<PipelineSettled> = new Set();
    private readonly cache: ComputePipelineCache;
    private readonly arrays: Array<{ destroy(): void }> = [];
    private closed: boolean = false;
    recorded: boolean = false;

    constructor(cache: ComputePipelineCache) {
        this.cache = cache;
    }

    get(key: string, describe: () => ComputePipelineDescriptor): ComputePipeline {
        assert(!this.closed, "Compute.warmup: the callback's kernels and ndarray cannot be used after the callback returns");
        this.recorded = true;
        const settled = this.cache.request(key, describe);
        if (settled) this.requests.add(settled);
        return PLACEHOLDER;
    }

    own<T extends { destroy(): void }>(array: T): T {
        this.arrays.push(array);
        return array;
    }

    close(): void {
        this.closed = true;
        for (const array of this.arrays) array.destroy();
        this.arrays.length = 0;
    }
}
