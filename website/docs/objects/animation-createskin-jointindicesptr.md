# animation.createSkin#jointIndicesPtr

## Summary

animation.createSkin#jointIndicesPtr identifies the table that maps skin-local joint indices to transform-store indices. Use it to locate the corresponding poses from Wasm code while the skin remains live.

## Syntax
```ts
Skin.jointIndicesPtr: WasmPtr
```

## Returns

`WasmPtr` - Byte offset to `jointCount` packed `u32` transform indices in the same order as the inverse-bind matrices. The skin frees the table on disposal, and later reads of this property throw.

## See Also
- [animation.createSkin#invBindPtr](./animation-createskin-invbindptr.md)
- [animation.createSkin#dispose](./animation-createskin-dispose.md)
