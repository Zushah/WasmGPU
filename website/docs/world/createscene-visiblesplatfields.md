# createScene#visibleSplatFields

## Summary

createScene#visibleSplatFields returns a filtered snapshot of attached splat fields whose `visible` flag is true. Use it for work restricted to fields enabled for rendering.

## Syntax

```ts
Scene.visibleSplatFields: SplatField[]
const visible = scene.visibleSplatFields;
```

## Returns

`SplatField[]` - A fresh array of the existing scene objects, in scene order. Camera-dependent culling is separate from this query.

## See Also

- [createScene#splatFields](./createscene-splatfields.md)
- [createScene#traverseVisibleSplatFields](./createscene-traversevisiblesplatfields.md)
