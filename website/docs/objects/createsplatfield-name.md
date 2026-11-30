# createSplatField#name

## Summary

createSplatField#name is the scene lookup label. It defaults to `null`. Assign a string when another part of the application needs to find the field by name after attaching it.

## Syntax

```ts
SplatField.name: string | null
splatField.name = "density";
```

## Notes

Names can repeat. Use [findAllSplatFieldsByName](../world/createscene-findallsplatfieldsbyname.md) when looking up a shared label.

## See Also

- [createScene#findSplatFieldByName](../world/createscene-findsplatfieldbyname.md)
- [createScene#findAllSplatFieldsByName](../world/createscene-findallsplatfieldsbyname.md)
