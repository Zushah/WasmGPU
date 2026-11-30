# animation.createSkin#invBindPtr

## Summary

animation.createSkin#invBindPtr identifies the matrix table used to transform vertices from bind pose. Use the pointer for Wasm-side skinning or inspection while the skin remains live.

## Syntax
```ts
Skin.invBindPtr: WasmPtr
```

## Returns

`WasmPtr` - Byte offset to `jointCount * 16` consecutive `f32` values in joint order. Each record is one column-major 4×4 matrix. The skin frees the table on disposal, and later reads of this property throw.

## See Also
- [animation.createSkin#jointIndicesPtr](./animation-createskin-jointindicesptr.md)
- [animation.createSkin#dispose](./animation-createskin-dispose.md)
