# createSplatField#refreshFromWasm

## Summary

`createSplatField#refreshFromWasm()` re-reads all attached WebAssembly channels after producer writes or changes to exported view metadata. All active channels must cover one shared `splatCount`; `shDegree` changes the required spherical-harmonic record width.

## Syntax

```ts
SplatField.refreshFromWasm(options?: SplatFieldWasmRefreshOptions): void
```

## Notes

Pass `splatCount` to select an active prefix. If omitted, the first attached view in center/opacity, rotation, scale, and color-channel order determines the count from its complete records. All later channels must cover that prefix.

Omit `keepCPUData` to keep the current retention setting, initially `false`. Pass `recomputeBounds: true` to recompute bounds from borrowed centers and scales during a core-channel refresh. Explicit bounds are preserved. Pass `shDegree` when the spherical-harmonic layout changes. [Upload](./createsplatfield-upload.md) transfers the refreshed records to the GPU.

For writes to attached GPU buffers, call `markDataDirty()` instead.

## See Also

- [createSplatField#markDataDirty](./createsplatfield-markdatadirty.md)

- [createSplatField#setWasmPackedData](./createsplatfield-setwasmpackeddata.md)
- [createSplatField#upload](./createsplatfield-upload.md)
