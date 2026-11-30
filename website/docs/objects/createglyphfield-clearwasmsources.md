# createGlyphField#clearWasmSources

## Summary

`createGlyphField#clearWasmSources()` detaches every borrowed `WasmMemoryView` without freeing Wasm memory and destroys the field-managed GPU copies for those channels. Non-Wasm CPU arrays, legacy pointers, external buffers, count, and explicit bounds remain.

Before drawing again, replace any detached position, rotation, or scale source. Use [setCPUData](./createglyphfield-setcpudata.md) or [setBuffers](./createglyphfield-setbuffers.md) to install the channels together.

## Syntax

```ts
GlyphField.clearWasmSources(): void
```

## See Also

- [createGlyphField#refreshFromWasm](./createglyphfield-refreshfromwasm.md)
- [createGlyphField#destroy](./createglyphfield-destroy.md)
