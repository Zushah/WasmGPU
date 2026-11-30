# animation.createClip#samplersPtr

## Summary
animation.createClip#samplersPtr returns the Wasm pointer to the clip's packed sampler records. The table contains `samplerCount` records and is valid only while the clip is not disposed.

## Syntax
```ts
AnimationClip.samplersPtr: WasmPtr
```

## Returns

`WasmPtr` - Byte pointer to `samplerCount` records of five `u32` lanes. A row stores the key-time byte pointer, key count, value byte pointer, floats per value and interpolation code (`0` for step, `1` for linear, `2` for cubic spline). Times and values are `f32`. A cubic key stores three values of that width in order: incoming tangent, value and outgoing tangent.

## See Also
- [animation.createClip#channelsPtr](./animation-createclip-channelsptr.md)
- [animation.createClip#dispose](./animation-createclip-dispose.md)
