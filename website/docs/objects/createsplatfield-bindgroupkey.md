# createSplatField#bindGroupKey

## Summary

createSplatField#bindGroupKey is an opaque token for the buffer bindings on the field. It starts at `null`. Buffer replacement can clear it, and the renderer records a key when it next builds the group.

## Syntax

```ts
SplatField.bindGroupKey: string | null
const key = field.bindGroupKey;
```

## Notes

Read it only as a diagnostic token within the current runtime. In-place writes can change splat data without changing the bindings. After writing a caller-supplied center/opacity buffer, use [markDataDirty](./createsplatfield-markdatadirty.md) to invalidate depth sorting.

## See Also

- [createSplatField#bindGroup](./createsplatfield-bindgroup.md)
- [createSplatField#upload](./createsplatfield-upload.md)
