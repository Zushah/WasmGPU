# createScene#visibleLatticeSpaces

## Summary

createScene#visibleLatticeSpaces returns a filtered snapshot of attached lattices whose `visible` flag is true. Use it to enumerate candidates before camera-dependent culling.

## Syntax

```ts
Scene.visibleLatticeSpaces: LatticeSpace[]
const visible = scene.visibleLatticeSpaces;
```

## Returns

`LatticeSpace[]` - A fresh array of the existing scene objects, in scene order. Changes to the returned array leave scene membership unchanged.

## See Also

- [createScene#latticeSpaces](./createscene-latticespaces.md)
- [createScene#traverseVisibleLatticeSpaces](./createscene-traversevisiblelatticespaces.md)
