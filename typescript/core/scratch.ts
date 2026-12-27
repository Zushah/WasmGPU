/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { WasmHeapArena } from "../wasm";
import type { WasmPtr } from "../wasm";

const SCRATCH_MIN_BYTES = 1 << 20;

const createScratchArena = (required: number, preferred: number): WasmHeapArena => {
    if (preferred > required) try { return new WasmHeapArena(preferred); } catch { /* retry with the smallest block that fits */ }
    return new WasmHeapArena(required);
};

export class RendererScratch {
    private readonly arenas: WasmHeapArena[] = [];
    private active: number = 0;

    reset(): void {
        for (const arena of this.arenas) arena.reset();
        this.active = 0;
    }

    alloc(bytes: number, align: number = 16): WasmPtr {
        const required = bytes + align;
        if (required > 0xffffffff) throw new Error(`Renderer scratch allocation is too large (${bytes} bytes).`);
        while (this.active < this.arenas.length && this.arenas[this.active].usedBytes() + required > this.arenas[this.active].capBytes) this.active++;
        if (this.active === this.arenas.length) this.arenas.push(createScratchArena(required, Math.min(0xffffffff, Math.max(required, this.capBytes(), SCRATCH_MIN_BYTES))));
        return this.arenas[this.active].alloc(bytes, align);
    }

    allocF32(length: number): WasmPtr {
        return this.alloc(length * 4, 16);
    }

    usedBytes(): number {
        return this.arenas.reduce((total, arena) => total + arena.usedBytes(), 0);
    }

    capBytes(): number {
        return this.arenas.reduce((total, arena) => total + arena.capBytes, 0);
    }

    destroy(): void {
        for (const arena of this.arenas) arena.destroy();
        this.arenas.length = 0;
        this.active = 0;
    }
}
