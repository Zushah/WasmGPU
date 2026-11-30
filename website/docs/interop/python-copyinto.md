# python.copyInto

## Summary
python.copyInto copies values from a Python buffer into an existing WasmGPU ndarray. It broadcasts the source to the destination shape and can convert values to the destination dtype.

## Syntax
```ts
copyInto(dst: CPUndarray | GPUndarray, src: PythonArraySource, options?: PythonCopyIntoOptions): void
wgpu.python.copyInto(a, source);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `dst` | <code>CPUndarray &#124; GPUndarray</code> | Yes | Live destination with distinct addresses for its logical elements. GPU output must be on the compute device. |
| `src` | `PythonArraySource` | Yes | Pyodide proxy or [buffer descriptor](./wasmgpu-python.md) with a broadcastable shape. |
| `options` | `PythonCopyIntoOptions` | No | Materialization and dtype conversion policy. |

## Returns
`void` - Updates the existing allocation. GPU uploads or compute copies are ordered on the compute queue when the call returns.

## Type Details
```ts
type PythonCopyIntoOptions = { copy?: PythonCopyPolicy; cast?: boolean };
```

`cast` defaults to `false` and requires matching dtypes by default. When enabled it follows [ndarray cast](../compute/compute-ndarray-cast.md) rules. `copy` defaults to `"if_needed"`. With `"never"`, the source and destination must match in dtype, shape and dense layout. The GPU direct path also needs `COPY_DST` and a write range that fits alignment and padding constraints. Use `"if_needed"` or `"always"` to allow staging.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const a = wgpu.compute.ndarray.empty("f32", { shape: [2, 3] });
const row = { data: new Float32Array([1, 2, 3]), shape: [3], strides: [1], offset: 0 };
wgpu.python.copyInto(a, row);
console.log(a.data()); // [1, 2, 3, 1, 2, 3]
a.destroy();
```

## Notes
Overlapping or broadcast destinations throw. GPU destinations with one- or two-byte elements must be C-contiguous.

## See Also
- [WasmGPU.python](./wasmgpu-python.md)
- [python.copyOut](./python-copyout.md)
- [compute.ndarray.copyInto](../compute/compute-ndarray-copyinto.md)
