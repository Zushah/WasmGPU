/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { captureValidationError } from "../utils";
import type { RendererContext } from "./context";

type Pipeline = GPURenderPipeline | GPUComputePipeline;

export type PendingPipeline = {
    placeholder: Pipeline;
    settled: Promise<Error | null>
};

const requestPipeline = <T extends Pipeline>(ctx: RendererContext, cache: Map<string, T>, key: string, label: string, module: GPUShaderModule, compile: () => Promise<T>): T => {
    const placeholder = {} as T;
    const moduleError = ctx.shaderModuleErrors.get(module);
    const settled = compile().then((pipeline) => {
        if (!ctx.destroyed && !cache.has(key)) cache.set(key, pipeline);
        return null;
    }, async (error: Error) => new Error(`${label}: ${(await moduleError)?.message ?? error.message}`, { cause: error })).finally(() => ctx.pendingPipelines.delete(key));
    ctx.pendingPipelines.set(key, { placeholder, settled });
    ctx.pipelineRequests!.add(settled);
    return placeholder;
};

const findPipeline = <T extends Pipeline>(ctx: RendererContext, cache: Map<string, T>, key: string): T | undefined => {
    const cached = cache.get(key);
    if (cached || !ctx.pipelineRequests) return cached;
    const pending = ctx.pendingPipelines.get(key);
    if (pending) ctx.pipelineRequests.add(pending.settled);
    return pending?.placeholder as T | undefined;
};

export const findRenderPipeline = (ctx: RendererContext, key: string): GPURenderPipeline | undefined => findPipeline(ctx, ctx.pipelineCache, key);

export const findComputePipeline = (ctx: RendererContext, key: string): GPUComputePipeline | undefined => findPipeline(ctx, ctx.computePipelineCache, key);

export const createRenderPipeline = (ctx: RendererContext, key: string, descriptor: GPURenderPipelineDescriptor): GPURenderPipeline => {
    if (ctx.pipelineRequests) return requestPipeline(ctx, ctx.pipelineCache, key, descriptor.label ?? key, descriptor.vertex.module, () => ctx.device.createRenderPipelineAsync(descriptor));
    const pipeline = ctx.device.createRenderPipeline(descriptor);
    ctx.pipelineCache.set(key, pipeline);
    return pipeline;
};

export const createComputePipeline = (ctx: RendererContext, key: string, descriptor: GPUComputePipelineDescriptor): GPUComputePipeline => {
    if (ctx.pipelineRequests) return requestPipeline(ctx, ctx.computePipelineCache, key, descriptor.label ?? key, descriptor.compute.module, () => ctx.device.createComputePipelineAsync(descriptor));
    const pipeline = ctx.device.createComputePipeline(descriptor);
    ctx.computePipelineCache.set(key, pipeline);
    return pipeline;
};

export const getOrCreateShaderModule = (ctx: RendererContext, code: string): GPUShaderModule => {
    let module = ctx.shaderCache.get(code);
    if (module) return module;
    if (ctx.pipelineRequests) {
        const { value, error } = captureValidationError(ctx.device, () => ctx.device.createShaderModule({ code }));
        ctx.shaderModuleErrors.set(value, error);
        module = value;
    } else module = ctx.device.createShaderModule({ code });
    ctx.shaderCache.set(code, module);
    return module;
};

export const compilePipelines = async (ctx: RendererContext, request: () => void): Promise<void> => {
    if (ctx.destroyed) throw new Error("Renderer.warmup: the renderer has been destroyed.");
    const requests = new Set<Promise<Error | null>>();
    ctx.pipelineRequests = requests;
    try { request(); }
    finally { ctx.pipelineRequests = null; }
    const errors = (await Promise.all(requests)).filter((error) => error !== null);
    if (ctx.destroyed) throw new Error("Renderer.warmup: the renderer was destroyed before warmup finished.");
    if (errors.length > 0) throw new AggregateError(errors, `Renderer.warmup: ${errors.length} pipeline${errors.length === 1 ? "" : "s"} failed to compile:\n${errors.map((error) => error.message).join("\n")}`);
};
