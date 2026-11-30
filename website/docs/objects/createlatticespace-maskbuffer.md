# createLatticeSpace#maskBuffer

## Summary

createLatticeSpace#maskBuffer exposes GPU storage for the optional cell-activity mask. Each X-fastest cell index addresses one `u32`. A zero entry disables its cell.

## Syntax

```ts
LatticeSpace.maskBuffer: GPUBuffer | null
```

## Returns

`GPUBuffer | null` - The current buffer, or `null` before upload or when no GPU mask exists. A configured CPU or Wasm mask can still make `hasMask` true.

## Notes

Replace or clear storage through [setMaskBuffer](./createlatticespace-setmaskbuffer.md) to keep ownership and bindings current. After writing it in place, call [markMaskDirty](./createlatticespace-markmaskdirty.md).

## See Also

- [createLatticeSpace#setMaskBuffer](./createlatticespace-setmaskbuffer.md)
- [createLatticeSpace#hasMask](./createlatticespace-hasmask.md)
