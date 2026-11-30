# createSplatField#clearWasmSources

## Summary

`createSplatField#clearWasmSources()` detaches every borrowed WebAssembly view and releases Wasm-managed GPU buffers owned by the field.

## Syntax

```ts
SplatField.clearWasmSources(): void
```

## Notes

The method never frees the producer's WebAssembly allocation. The active count is retained, and spherical-harmonic coloring is cleared. To draw a field after releasing its WebAssembly-backed core buffers, attach replacement center, rotation, and scale sources.

## See Also

- [createSplatField#refreshFromWasm](./createsplatfield-refreshfromwasm.md)
- [createSplatField#destroy](./createsplatfield-destroy.md)
