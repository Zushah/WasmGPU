# createScene#traverseSplatFields

## Summary

createScene#traverseSplatFields calls a function for every attached splat field in insertion order, including hidden ones. Use it to update field settings across the scene. Choose visible-only traversal for work limited to enabled fields.

## Syntax

```ts
Scene.traverseSplatFields(callback: (splatField: SplatField) => void): void
```

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `callback` | `(splatField: SplatField) => void` | Yes | Function invoked once for each field. |

## Returns

`void`

## See Also

- [createScene#traverseVisibleSplatFields](./createscene-traversevisiblesplatfields.md)
- [createScene#splatFields](./createscene-splatfields.md)
