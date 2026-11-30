# compute.workgroups1D

## Summary
compute.workgroups1D converts a 1D invocation count into dispatch workgroup counts.
This helper applies ceiling division so all requested invocations are covered.
If `invocations` is `0`, it returns `[0, 1, 1]` to represent an empty dispatch.
Use this for explicit command construction before `dispatch` or `encodeDispatch`.

The instance method rejects counts above `device.limits.maxComputeWorkgroupsPerDimension`. The standalone `workgroups1D` package export performs the same arithmetic without a device-limit check. For a shader that decodes a flattened grid, use `workgroupsFolded` when the ordinary grid would exceed the limit.

## Syntax
```ts
WasmGPU.compute.workgroups1D(invocations: number, workgroupSizeX: number): WorkgroupCounts
const workgroups = wgpu.compute.workgroups1D(invocations, workgroupSizeX);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `invocations` | `number` | Yes | Total 1D logical thread count you want to process. |
| `workgroupSizeX` | `number` | Yes | `@workgroup_size` X dimension declared in the WGSL kernel. |

## Returns
`WorkgroupCounts` - Three-component dispatch counts `[x, y, z]`.

## Type Details
```ts
type WorkgroupCounts = readonly [number, number, number];
```

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const invocations = 100000;
const groupSizeX = 256;
const workgroups = wgpu.compute.workgroups1D(invocations, groupSizeX);

console.log(workgroups);
```

## See Also
- [compute.workgroups2D](./compute-workgroups2d.md)
- [compute.workgroups3D](./compute-workgroups3d.md)
- [compute.dispatch1D](./compute-dispatch1d.md)
- [compute.dispatch](./compute-dispatch.md)
- [compute.encodeDispatch](./compute-encodedispatch.md)
