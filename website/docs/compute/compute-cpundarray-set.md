# compute.CPUndarray#set

## Summary
compute.CPUndarray#set writes one element by multidimensional indices.
Indices are validated against shape and mapped through strides/offset.
Use this for element updates on arbitrary layouts.
Writing through a view changes the shared storage, including any other logical indices that address the same element. For contiguous bulk writes, mutate the array returned by `data()` instead.

## Syntax
```ts
CPUndarray.set(value: number | ComplexScalar, ...indices: number[]): void
a.set(value, i0, i1, i2);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | <code>number &#124; ComplexScalar</code> | Yes | A real number or, for complex arrays, a `[re, im]` pair. A number written to a complex element sets its imaginary component to zero. |
| `...indices` | `number[]` | Yes | One non-negative integer index per dimension, in shape order. For a scalar, pass none. |

## Returns
`void` - This method does not return a value.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const a = wgpu.compute.ndarray.zeros("f32", { shape: [2, 2] });
a.set(3.14, 1, 0);
console.log(a.get(1, 0));
a.destroy();
```

## See Also
- [compute.CPUndarray#get](./compute-cpundarray-get.md)
- [compute.CPUndarray#data](./compute-cpundarray-data.md)
- [compute.CPUndarray#zero_](./compute-cpundarray-zero_.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [compute.ndarray#layout](./compute-ndarray-layout.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
