# WasmGPU.python

## Summary
WasmGPU.python copies data between Pyodide buffers and WasmGPU ndarrays. It supports scalar, empty and multidimensional arrays, including transposed, reversed and broadcast views. Use the Python helper for NumPy casting policies and basic indexing from Python.

## Syntax
```ts
readonly python: PythonInterop
const py = wgpu.python;
```

## Available APIs
- [python.toCPU](./python-tocpu.md) copies into WebAssembly memory.
- [python.toGPU](./python-togpu.md) copies into storage on the compute device.
- [python.copyInto](./python-copyinto.md) writes into an existing WasmGPU ndarray.
- [python.copyOut](./python-copyout.md) writes into an existing Python buffer.

## Type Details
```ts
type PyProxyLike = { getBuffer: (type?: string) => PyBufferLike };
type PyBufferLike = {
    data: ArrayBufferView;
    shape: number[];
    strides: number[];
    offset: number;
    c_contiguous?: boolean | number;
    f_contiguous?: boolean | number;
    format?: string;
    itemsize?: number;
    ndim?: number;
    nbytes?: number;
    readonly?: boolean | number;
    release?: () => void;
};
type PythonArraySource = PyProxyLike | PyBufferLike;
```

A Pyodide proxy is acquired through `getBuffer("u8")` and released after use. A pre-acquired buffer is borrowed. The caller keeps it live and releases it. In either form, `offset` and `strides` are measured in elements of the underlying `data` view, so they are bytes for `Uint8Array`. A negative stride needs an offset large enough to keep all addresses inside that view. Optional `nbytes` is the span from the lowest address to the end of the highest addressed element, including gaps. Rank, item size and contiguity metadata must agree with the layout.

The bridge supports the [ten ndarray dtypes](../compute/dtypeinfo.md), with interleaved real and imaginary components for complex buffers. When supplied, the native or little-endian buffer format and `itemsize` identify the dtype. The typed view must be a byte view or use the matching storage constructor. Without a format, the constructor identifies a real dtype. Boolean, big-endian, bigint, `DataView` and `Uint8ClampedArray` sources are rejected.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const input = { data: new Float32Array([1, 2, 3]), shape: [3], strides: [-1], offset: 2 };
const cpu = wgpu.python.toCPU(input);
console.log(cpu.data()); // [3, 2, 1]
cpu.destroy();
```

## See Also
- [WasmGPUInterop](./wasmgpuinterop.md)
- [compute.ndarray](../compute/compute-ndarray.md)
- [WasmGPU.webassembly](./wasmgpu-webassembly.md)
