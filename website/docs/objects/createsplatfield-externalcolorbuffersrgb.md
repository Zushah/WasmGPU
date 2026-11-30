# createSplatField#externalColorBufferSrgb

## Summary

createSplatField#externalColorBufferSrgb reports whether the shader decodes packed direct RGB from sRGB. Use it to interpret the values in [colorBuffer](./createsplatfield-colorbuffer.md). Alpha is always linear.

## Syntax

```ts
readonly SplatField.externalColorBufferSrgb: boolean
```

## Notes

The flag is true for direct colors supplied through a GPU buffer or a WebAssembly view with `colorSpace: "srgb"`. CPU color arrays are converted during packing when that color space is selected, so their buffer already contains linear RGB. Spherical-harmonic output uses `colorSpace` directly.

## See Also

- [createSplatField#colorSpace](./createsplatfield-colorspace.md)
- [WasmGPU.createSplatField](./wasmgpu-createsplatfield.md)
