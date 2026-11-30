# createSplatField#colorSpace

## Summary

`createSplatField#colorSpace` reports the construction-time interpretation of direct RGB/RGBA or spherical-harmonic color. With `"srgb"`, packing decodes CPU-supplied direct RGB to linear. The shader decodes sRGB for direct RGB in GPU or WebAssembly sources and for RGB evaluated from spherical harmonics. Alpha stays linear. The property is read-only and defaults to `"linear"`.

## Syntax

```ts
readonly SplatField.colorSpace: "linear" | "srgb"
```

## See Also

- [WasmGPU.createSplatField](./wasmgpu-createsplatfield.md)
- [createSplatField#externalColorBufferSrgb](./createsplatfield-externalcolorbuffersrgb.md)
