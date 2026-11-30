# compute.readback.destroy

## Summary
compute.readback.destroy releases the staging buffers owned by a readback ring. Let pending reads finish first. Destroy a caller-created ring when finished with it, and let the compute service tear down its shared ring.

## Syntax
```ts
ReadbackRing.destroy(): void
readonly ReadbackRing.isDestroyed: boolean
ring.destroy();
```

## Parameters
This API does not take parameters.

## Returns
`void` - The ring is marked destroyed, and `isDestroyed` returns `true`. Repeated destruction has no effect. Future reads fail.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const ring = wgpu.compute.createReadbackRing({ slots: 2, labelPrefix: "temp" });
ring.destroy();

wgpu.destroy();
```

## See Also
- [compute.readback](./compute-readback.md)
- [compute.createReadbackRing](./compute-createreadbackring.md)
- [compute.readback.read](./compute-readback-read.md)
- [compute.readback.readAs](./compute-readback-readas.md)
- [compute.destroy](./compute-destroy.md)
- [WasmGPU.destroy](../render/wasmgpu-destroy.md)
