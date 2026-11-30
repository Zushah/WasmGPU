# animation.createSkin#disposed

## Summary

animation.createSkin#disposed reports whether the skin's Wasm joint tables have been released. After disposal, operations that need those tables throw. Dispose each skin instance separately to release its GPU resources.

## Syntax
```ts
Skin.disposed: boolean
```

## Returns
`boolean`

## See Also
- [animation.createSkin#dispose](./animation-createskin-dispose.md)
- [animation.createSkin#createInstance](./animation-createskin-createinstance.md)
