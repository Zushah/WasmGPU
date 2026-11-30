# createSplatField#upload

## Summary

createSplatField#upload copies pending CPU or WebAssembly splat records into owned GPU buffers. The renderer uploads dirty channels as needed. Call this method directly when another GPU operation needs the buffers before rendering.

## Syntax

```ts
SplatField.upload(device: GPUDevice, queue: GPUQueue): void
field.upload(device, queue);
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `device` | `GPUDevice` | Yes | Device that owns the uploaded buffers. |
| `queue` | `GPUQueue` | Yes | Queue used to copy active records. |

## Notes

Only active records are copied. Capacity hints supplied by WebAssembly setters can reserve reusable GPU space without changing `splatCount`. Upload never frees borrowed WebAssembly memory. CPU arrays are discarded afterward unless `keepCPUData` is enabled.

After a producer changes WebAssembly records or exported view metadata, call `refreshFromWasm()` before uploading so the active ranges are revalidated and marked for transfer.

Externally supplied GPU channels are used directly. When they omit a direct color buffer, uploading can provide a managed white fallback. Call `markDataDirty()` after changing external records.

## See Also

- [createSplatField#markDataDirty](./createsplatfield-markdatadirty.md)

- [createSplatField#setWasmPackedData](./createsplatfield-setwasmpackeddata.md)
- [createSplatField#refreshFromWasm](./createsplatfield-refreshfromwasm.md)
- [createSplatField#dropCPUData](./createsplatfield-dropcpudata.md)
