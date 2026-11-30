# createLatticeSpace#colorSpace

## Summary

createLatticeSpace#colorSpace says how to interpret the RGB channels of direct RGBA cell records. Keep the default `"linear"` for linear data. Assign `"srgb"` for normalized sRGB channels that need decoding before lighting.

## Syntax

```ts
LatticeSpace.colorSpace: "linear" | "srgb"
```

## Notes

This setting applies to `"rgba"` mode and leaves alpha unchanged. To change a scalar gradient, assign [colormap](./createlatticespace-colormap.md).

## See Also

- [createLatticeSpace#colorMode](./createlatticespace-colormode.md)
- [createLatticeSpace#getUniformData](./createlatticespace-getuniformdata.md)
