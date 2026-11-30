# compute.ndarray.flip

## Summary
compute.ndarray.flip reverses element order along selected axes using a view. The shape stays the same and the selected strides change sign.

## Syntax
```ts
flip<T extends CPUndarray | GPUndarray>(a: T, axes?: number | ReadonlyArray<number>): T
const reversed = nd.flip(a, -1);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `a` | <code>CPUndarray &#124; GPUndarray</code> | Yes | Live input array. |
| `axes` | <code>number &#124; ReadonlyArray&lt;number&gt;</code> | No | Distinct integer axes. Negative indices count from the end. Omission reverses every axis. |

## Returns
`T` - View starting at the last element along each selected non-empty axis. Keep its root alive and destroy the view separately.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const nd = wgpu.compute.ndarray;
const a = nd.fromArray("f32", [3], [1, 2, 3]);
const reversed = nd.flip(a);
console.log(reversed.get(0)); // 3
reversed.destroy();
a.destroy();
```

## See Also
- [compute.ndarray.slice](./compute-ndarray-slice.md)
- [compute.ndarray.transpose](./compute-ndarray-transpose.md)
- [compute.ndarray#base](./compute-ndarray-base.md)
