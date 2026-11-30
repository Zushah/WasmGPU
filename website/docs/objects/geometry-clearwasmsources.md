# geometry#clearWasmSources

## Summary

geometry#clearWasmSources detaches all borrowed Wasm vertex and index views and destroys the GPU buffers managed for those views. The producer owns the Wasm allocations.

## Syntax

```ts
Geometry.clearWasmSources(): void
geometry.clearWasmSources();
```

## Notes

If `wasmPositions` supplied the only position data, retain a CPU snapshot during refresh before clearing, or attach a replacement position source before the next upload.

## See Also

- [geometry#refreshFromWasm](./geometry-refreshfromwasm.md)
- [geometry#setWasmPositions](./geometry-setwasmpositions.md)
- [geometry#destroy](./geometry-destroy.md)
