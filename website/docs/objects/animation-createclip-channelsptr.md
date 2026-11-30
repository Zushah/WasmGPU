# animation.createClip#channelsPtr

## Summary
animation.createClip#channelsPtr returns the Wasm pointer to the clip's packed transform-channel records. The table contains `channelCount` records and is valid only while the clip is not disposed.

## Syntax
```ts
AnimationClip.channelsPtr: WasmPtr
```

## Returns

`WasmPtr` - Byte pointer to `channelCount` records of three `u32` lanes. Each row stores the sampler index, transform-store index and path code (`0` for translation, `1` for rotation, `2` for scale). Use the clip's JavaScript sampling API when you only need to update a pose.

## See Also
- [animation.createClip#samplersPtr](./animation-createclip-samplersptr.md)
- [animation.createClip#dispose](./animation-createclip-dispose.md)
