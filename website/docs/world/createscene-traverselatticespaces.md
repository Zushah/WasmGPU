# createScene#traverseLatticeSpaces

## Summary

createScene#traverseLatticeSpaces calls a function for every attached lattice in insertion order, including hidden ones. Use it to apply a scene-wide style or data update to lattices without changing scene membership.

## Syntax

```ts
Scene.traverseLatticeSpaces(callback: (latticeSpace: LatticeSpace) => void): void
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `callback` | `(latticeSpace: LatticeSpace) => void` | Yes | Function invoked once for each space. |

## Returns

`void`

## See Also

- [createScene#traverseVisibleLatticeSpaces](./createscene-traversevisiblelatticespaces.md)
- [createScene#latticeSpaces](./createscene-latticespaces.md)
