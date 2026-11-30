# geometry#hasSkinAttributes

## Summary
geometry#hasSkinAttributes checks whether both primary skinning attributes are available from CPU arrays or attached Wasm views. Use it to inspect a geometry before it has been uploaded to the GPU.

## Syntax
```ts
readonly Geometry.hasSkinAttributes: boolean
readonly Geometry.hasSkin8Attributes: boolean
const hasPrimarySkinning = geometry.hasSkinAttributes;
```

## Returns
`boolean` - `true` when joints and weights are both available. The companion `hasSkin8Attributes` also requires the second set of joints and weights.

## Notes
These checks describe the geometry's source attributes. Use [isSkinned](./geometry-isskinned.md) and [isSkinned8](./geometry-isskinned8.md) to check for the corresponding uploaded buffers. A mesh also needs a skin instance to render with skinning.

## See Also
- [geometry.custom](./geometry-custom.md)
- [geometry#isSkinned](./geometry-isskinned.md)
- [geometry#isSkinned8](./geometry-isskinned8.md)
- [animation.createSkin#createInstance](./animation-createskin-createinstance.md)
