# createLatticeSpace#transform

## Summary

createLatticeSpace#transform is the owned local-to-world transform. Use its setters to move, rotate or scale the entire lattice without changing its cell indexing or local spacing.

## Syntax

```ts
readonly LatticeSpace.transform: Transform
lattice.transform.setPosition(2, 0, 0);
```

## Returns

`Transform` - The live transform used by rendering and world bounds. The lattice disposes it on destruction.

## See Also

- [createLatticeSpace#getWorldBounds](./createlatticespace-getworldbounds.md)
- [createLatticeSpace#destroy](./createlatticespace-destroy.md)
- [createTransform#setParent](../render/createtransform-setparent.md)
