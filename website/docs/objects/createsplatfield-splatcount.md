# createSplatField#splatCount

## Summary

createSplatField#splatCount reports the active record count. For caller-supplied GPU buffers, assign a count to draw a different prefix of the existing storage. CPU arrays and borrowed Wasm views derive their active counts when configured or refreshed.

## Syntax

```ts
SplatField.splatCount: number
const count = field.splatCount;
field.splatCount = nextCount;
```

## Parameters
Assign a non-negative integer only when the field uses caller-supplied GPU buffers. The active prefix must fit all supplied channel buffers. The field can resize its own fallback white color buffer as needed.

## Returns

`number` - A non-negative record count.

## Notes
Changing the count invalidates the cached sort. When you overwrite existing records without changing the count, call `markDataDirty()`. Update any explicit bounds when the new prefix changes them. For Wasm-backed fields, change the active count through refresh options.

## See Also

- [createSplatField#markDataDirty](./createsplatfield-markdatadirty.md)

- [WasmGPU.createSplatField](./wasmgpu-createsplatfield.md)
- [createSplatField#getSplatRecord](./createsplatfield-getsplatrecord.md)
