# createSplatField#transform

## Summary

createSplatField#transform is the field's owned local-to-world transform. Move or parent it to place the entire field without rewriting its packed centers. Rendering and world bounds follow the world matrix.

## Syntax

```ts
readonly SplatField.transform: Transform
field.transform.setPosition(2, 0, 0);
```

## Returns

`Transform` - The live transform. The field disposes it when destroyed.

## See Also

- [createSplatField#getWorldBounds](./createsplatfield-getworldbounds.md)
- [createSplatField#destroy](./createsplatfield-destroy.md)
- [createTransform#setParent](../render/createtransform-setparent.md)
