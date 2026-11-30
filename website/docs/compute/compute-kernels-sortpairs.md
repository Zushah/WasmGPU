# compute.kernels.sortPairs

## Summary

compute.kernels.sortPairs sorts GPU keys in unsigned ascending order and moves each paired value with its key. Ties retain their original order. Use it to reorder a payload array or an array of original indices together with the keys.

## Syntax
```ts
sortPairs(keys: GPUndarray, values: GPUndarray, opts?: SortPairsOptions): SortPairsResult
const sorted = kernels.sortPairs(keys, values);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `keys` | `GPUndarray` | Yes | Rank-one `u32` keys. |
| `values` | `GPUndarray` | Yes | Same-length rank-one `f32` or `u32` values. |
| `opts` | `SortPairsOptions` | No | Optional outputs and [kernel dispatch settings](./compute-kernels.md). |

## Returns
`SortPairsResult` - Sorted keys and permuted values with their original lengths and dtypes. Empty inputs yield empty outputs.

## Type Details
```ts
type SortPairsOptions = KernelDispatchOptions & NdarrayGPUOptions & {
    outKeys?: GPUndarray;
    outValues?: GPUndarray;
};
type SortPairsResult = { keys: GPUndarray; values: GPUndarray };
```

Output ranges must be disjoint and their layouts C-contiguous. Pass the inputs as `outKeys` and `outValues` to sort matching C-contiguous arrays in place. Omitted outputs are allocated.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const { ndarray: nd, kernels } = wgpu.compute;
const keys = nd.fromArray("u32", [3], [2, 1, 1], { residency: "gpu" });
const values = nd.fromArray("f32", [3], [20, 10, 11], { residency: "gpu" });
const sorted = kernels.sortPairs(keys, values);
const cpu = await nd.toCPU(sorted.values);
console.log(cpu.data()); // [10, 11, 20]
for (const array of [cpu, sorted.keys, sorted.values, values, keys]) array.destroy();
```

## See Also
- [compute.kernels.sort](./compute-kernels-sort.md)
- [compute.kernels.compact](./compute-kernels-compact.md)
