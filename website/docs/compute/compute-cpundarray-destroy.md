# compute.CPUndarray#destroy

## Summary
compute.CPUndarray#destroy releases the array's WebAssembly metadata and any storage that it owns. Destroying a view leaves the root live. Destroying the root invalidates all its views. The call is idempotent.

After destruction, methods that access the array's memory throw, as does passing it to `compute.ndarray.toGPU`. Discard typed-array views before freeing the root because they can still point at bytes that the WebAssembly heap has reclaimed.

## Syntax
```ts
CPUndarray.destroy(): void
a.destroy();
```

## Returns
`void`

## Example
```js
const a = wgpu.compute.ndarray.fromArray("f32", [2], [1, 2]);
try {
    console.log(Array.from(a.data()));
} finally {
    a.destroy();
}
```

## See Also
- [compute.CPUndarray#destroyed](./compute-cpundarray-destroyed.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [compute.CPUndarray#backingBytes](./compute-cpundarray-backingbytes.md)
