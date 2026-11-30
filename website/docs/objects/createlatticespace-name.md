# createLatticeSpace#name

## Summary

createLatticeSpace#name is an optional label used by scene name lookups. It defaults to `null`. Assign a string to look up the lattice after adding it to a scene.

## Syntax

```ts
LatticeSpace.name: string | null
```

## Notes

Names can repeat. Use [findAllLatticeSpacesByName](../world/createscene-findalllatticespacesbyname.md) when multiple lattices share a label.

## See Also

- [createScene#findLatticeSpaceByName](../world/createscene-findlatticespacebyname.md)
- [createScene#findAllLatticeSpacesByName](../world/createscene-findalllatticespacesbyname.md)
