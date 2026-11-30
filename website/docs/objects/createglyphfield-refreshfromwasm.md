# createGlyphField#refreshFromWasm

## Summary

`createGlyphField#refreshFromWasm()` refreshes attached channels in positions/rotations/scales/attributes order after producer writes or memory growth. It validates a shared active count, optionally snapshots CPU data/recomputes non-explicit bounds, and marks channels for later GPU upload.

## Syntax

```ts
GlyphField.refreshFromWasm(options?: GlyphFieldWasmRefreshOptions): void
```

## Notes

Pass `instanceCount` to select an active prefix. If omitted, the first attached core view in positions, rotations, scales order determines the count from its length. If only attributes are attached, the field uses its current count. Each view must cover the active prefix.

`keepCPUData` defaults to the current retention setting. To recompute bounds from borrowed positions and scales, pass `recomputeBounds: true`. This preserves explicit bounds, and refreshing attributes alone does not recompute them. The next `upload()` copies the refreshed records to the GPU.

## See Also

- [createGlyphField#setCPUData](./createglyphfield-setcpudata.md)
- [createGlyphField#clearWasmSources](./createglyphfield-clearwasmsources.md)
