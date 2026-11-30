# createSplatField#centerOpacityBuffer

## Summary

createSplatField#centerOpacityBuffer exposes the GPU channel used for splat placement and depth sorting. Each record contains the local-space center and per-splat opacity.

## Syntax

```ts
SplatField.centerOpacityBuffer: GPUBuffer | null
const centers = field.centerOpacityBuffer;
```

## Returns

`GPUBuffer | null` - Four `f32` lanes per splat in `[x, y, z, opacity]` order, or `null` if GPU storage is unavailable.

## Notes

For caller-supplied GPU storage, call [markDataDirty](./createsplatfield-markdatadirty.md) after updating centers in place to invalidate cached depth sorting. For a Wasm source, refresh the view through the field and let it upload. Read the handle again after a refresh that grows GPU storage.

## See Also

- [createSplatField#upload](./createsplatfield-upload.md)
- [createSplatField#markDataDirty](./createsplatfield-markdatadirty.md)
- [createSplatField#setWasmCenterOpacity](./createsplatfield-setwasmcenteropacity.md)
