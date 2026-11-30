# compute.CPUndarray#destroyed

## Summary

compute.CPUndarray#destroyed reports whether the array can still be accessed. A borrowed view becomes invalid when either the view itself or its root is destroyed. Check this flag before using an array whose owner may already have released it.

## Syntax
```ts
CPUndarray.destroyed: boolean
```

## Returns
`boolean` - `true` after destruction of the array or its root.

## Example
```js
const a = wgpu.compute.ndarray.zeros("f32", { shape: [4] });
console.log(a.destroyed); // false
a.destroy();
console.log(a.destroyed); // true
```

## See Also
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
- [compute.CPUndarray#basePtrBytes](./compute-cpundarray-baseptrbytes.md)
