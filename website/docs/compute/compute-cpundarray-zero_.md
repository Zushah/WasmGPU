# compute.CPUndarray#zero_

## Summary

compute.CPUndarray#zero_ clears values in place so aliases see the change. An owning array clears its backing range, including layout gaps. A view clears only the elements it addresses, even if its strides are negative or sparse.

## Syntax
```ts
CPUndarray.zero_(): void
a.zero_();
```

## Parameters
This API does not take parameters.

## Returns
`void` - This method does not return a value.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const a = wgpu.compute.ndarray.fromArray("u32", [4], new Uint32Array([1, 2, 3, 4]));
a.zero_();
console.log(Array.from(a.data()));
a.destroy();
```

## Notes

The call throws for a destroyed array. An empty array requires no writes.

## See Also
- [CPUndarray.zeros](./cpundarray-zeros.md)
- [compute.CPUndarray#backingBytes](./compute-cpundarray-backingbytes.md)
- [compute.CPUndarray#set](./compute-cpundarray-set.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [compute.ndarray.toGPU](./compute-ndarray-togpu.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
