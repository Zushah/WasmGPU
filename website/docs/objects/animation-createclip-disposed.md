# animation.createClip#disposed

## Summary

animation.createClip#disposed tells you whether the clip can still sample and expose its Wasm pointers. Pause players that borrow the clip before disposing it, or stop calling their update methods.

## Syntax
```ts
AnimationClip.disposed: boolean
```

## Returns
`boolean`

## See Also
- [animation.createClip#dispose](./animation-createclip-dispose.md)
- [animation.createClip#sample](./animation-createclip-sample.md)
