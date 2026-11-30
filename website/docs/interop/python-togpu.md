# python.toGPU

## Summary
python.toGPU copies a Python buffer into owned GPU storage. It preserves the logical shape and supports imports of transposed, reversed and broadcast arrays.

## Syntax
```ts
toGPU(src: PythonArraySource, options?: PythonGPUTransferOptions): GPUndarray
const a = wgpu.python.toGPU(source, { order: "C", copySrc: true });
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `src` | `PythonArraySource` | Yes | A Pyodide proxy or a borrowed [buffer descriptor](./wasmgpu-python.md). |
| `options` | `PythonGPUTransferOptions` | No | Layout, conversion, materialization and GPU buffer creation options. |

## Returns
`GPUndarray` - An owning array on the compute device. The copy or any work needed to materialize it is ready to use in queue order. Destroy it when finished.

## Type Details
```ts
type PythonGPUTransferOptions = PythonTransferOptions & {
    label?: string;
    copyDst?: boolean;
    copySrc?: boolean;
    usage?: GPUBufferUsageFlags;
};
```

Both copy flags default to `true`. Use `label` for GPU debugging and `usage` to add flags. The order, dtype and copy policies follow [python.toCPU](./python-tocpu.md). GPU import supports direct copies of all ndarray dtypes. Conversions between integer dtypes and `f64` or `c128` require conversion on the CPU or an intermediate supported dtype. Large transfers must fit the device's buffer limit and, for GPU materialization, its storage binding limit.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const source = { data: new Float32Array([1, 2, 3, 4]), shape: [2, 2], strides: [1, 2], offset: 0 };
const a = wgpu.python.toGPU(source, { order: "C" });
const cpu = await wgpu.compute.ndarray.toCPU(a);
console.log(cpu.data()); // [1, 3, 2, 4]
cpu.destroy();
a.destroy();
```

## See Also
- [python.toCPU](./python-tocpu.md)
- [python.copyInto](./python-copyinto.md)
- [python.copyOut](./python-copyout.md)
