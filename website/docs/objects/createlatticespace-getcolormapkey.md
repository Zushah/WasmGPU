# createLatticeSpace#getColormapKey

## Summary

createLatticeSpace#getColormapKey returns an opaque token identifying the configured built-in name or the assigned `Colormap` object. The renderer uses it to detect colormap changes while reusing bind groups.

## Syntax

```ts
LatticeSpace.getColormapKey(): string
```

## Returns

`string` - A token for comparing colormap identity at runtime. The token characterizes the selected map, independent of the current scalar range or transform. Avoid parsing or persisting it.

## See Also

- [createLatticeSpace#getColormapForBinding](./createlatticespace-getcolormapforbinding.md)
- [createLatticeSpace#colormap](./createlatticespace-colormap.md)
