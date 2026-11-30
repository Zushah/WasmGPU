# compute.CPUndarray#get

## Summary
compute.CPUndarray#get reads one element by multidimensional indices.
Indices are checked against shape bounds and converted through strides/offset.
Use this for generic indexing on contiguous or strided layouts.
Real elements return a number. Complex elements return a pair of components.

## Syntax
```ts
CPUndarray.get(...indices: number[]): number | ComplexScalar
const value = a.get(i0, i1, i2);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `...indices` | `number[]` | Yes | One non-negative integer index per dimension, in shape order. For a scalar, pass none. |

## Returns
`number | ComplexScalar` - A real value or a `[re, im]` pair at the indexed element.

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const a = wgpu.compute.ndarray.fromArray("u32", [2, 3], new Uint32Array([10, 20, 30, 40, 50, 60]));
console.log(a.get(0, 2), a.get(1, 1));
a.destroy();
```

## See Also
- [compute.CPUndarray#set](./compute-cpundarray-set.md)
- [compute.CPUndarray#data](./compute-cpundarray-data.md)
- [CPUndarray.empty](./cpundarray-empty.md)
- [compute.ndarray#layout](./compute-ndarray-layout.md)
- [CPUndarray.fromArray](./cpundarray-fromarray.md)
- [compute.CPUndarray#destroy](./compute-cpundarray-destroy.md)
