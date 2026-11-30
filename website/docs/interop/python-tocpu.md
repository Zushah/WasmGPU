# python.toCPU

## Summary
python.toCPU copies a Python buffer into a CPU ndarray backed by WasmGPU's WebAssembly memory. Choose an output order to pack the values or preserve the addressed source bytes and layout.

## Syntax
```ts
toCPU(src: PythonArraySource, options?: PythonTransferOptions): CPUndarray
const a = wgpu.python.toCPU(source, { order: "F" });
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `src` | `PythonArraySource` | Yes | A Pyodide proxy or a borrowed [buffer descriptor](./wasmgpu-python.md). |
| `options` | `PythonTransferOptions` | No | Output layout, materialization policy and optional dtype. |

## Returns
`CPUndarray` - An owning array with the source shape. Destroy it when finished. Mutating it leaves the Python source unchanged.

## Type Details
```ts
type PythonLayoutOrder = "K" | "C" | "F" | "A" | "preserve";
type PythonCopyPolicy = "never" | "if_needed" | "always";
type PythonTransferOptions = { order?: PythonLayoutOrder; copy?: PythonCopyPolicy; dtype?: DType };
```

- `"K"` is the default. It packs positive strides in the source's memory order as closely as possible. Reversed or repeated values are materialized when packing requires it.
- `"C"` packs in row-major order, `"F"` in column-major order and `"A"` uses column-major for a source that is Fortran-contiguous only and row-major otherwise.
- `"preserve"` copies the entire addressed byte extent, including gaps, and preserves signed or zero strides. The offset is relative to the copied extent. This order requires the original dtype.

`dtype` defaults to the source dtype. Conversion follows the [ndarray cast rules](../compute/compute-ndarray-cast.md) for supported representations. To convert a complex source to a real dtype, select a component first. `copy` defaults to `"if_needed"`. Use `"never"` when the requested result can be created by directly copying the original layout and dtype. `"always"` allows the same materialization as `"if_needed"`. Every result owns its storage, including with `"never"`.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const source = { data: new Uint16Array([4, 8, 12]), shape: [3], strides: [-1], offset: 2 };
const a = wgpu.python.toCPU(source, { order: "preserve", copy: "never" });
console.log(a.stridesBytes, a.get(0)); // [-2], 12
a.destroy();
```

## See Also
- [WasmGPU.python](./wasmgpu-python.md)
- [python.toGPU](./python-togpu.md)
- [python.copyOut](./python-copyout.md)
