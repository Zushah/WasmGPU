# createNodeLink#ndShape

## Summary
createNodeLink#ndShape stores the optional multidimensional layout used by `mapLinearNodeIndexToNd()` and node picking. The last dimension changes fastest. Reading or assigning the shape copies its positive signed 32-bit dimensions. Assign `null` or `[]` to clear it.

Edge picks return `null` for `ndIndex`.

## Syntax
```ts
NodeLink.ndShape: number[] | null
NodeLink.mapLinearNodeIndexToNd(index: number): number[] | null

const shape = nodeLink.ndShape;
nodeLink.ndShape = [2, 3];
const ndIndex = nodeLink.mapLinearNodeIndexToNd(5);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `number` | Yes | Zero-based node index in the nonnegative signed 32-bit range. |

## Returns
`number[] | null` - Decoded multidimensional node index, or `null` when `NodeLink.ndShape` is unset or the index cannot be mapped.

## See Also
- [WasmGPU.createNodeLink](./wasmgpu-createnodelink.md)
- [createNodeLink#count](./createnodelink-count.md)
- [createNodeLink#decodePickElement](./createnodelink-decodepickelement.md)
- [createNodeLink#getNodeRecord](./createnodelink-getnoderecord.md)
- [WasmGPU.pick](../interact/wasmgpu-pick.md)
