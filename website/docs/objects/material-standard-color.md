# material.standard#color

## Summary

material.standard#color is the linear RGB base-color factor. Use it for an untextured base color or to tint an assigned base-color texture. Reassign the tuple to mark the uniform data dirty.

## Syntax
```ts
StandardMaterial.color: Color
material.color = value;
const value = material.color;
```

## Returns
`Color` - Current RGB base-color factor.

## Type Details
### Color

```ts
type Color = [number, number, number];
```

## See Also
- [material.standard#baseColorTexture](./material-standard-basecolortexture.md)
- [material.standard#emissive](./material-standard-emissive.md)
- [material.standard#getUniformData](./material-standard-getuniformdata.md)
