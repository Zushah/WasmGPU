# createPointCloud#setPointsBuffer

## Summary
createPointCloud#setPointsBuffer replaces CPU and WebAssembly point sources with a packed external GPU buffer, sets `pointCount`, and clears computed—but not explicit—bounds. The buffer is borrowed by default; pass `{ ownBuffer: true }` to transfer destruction responsibility to the point cloud, which then destroys it on replacement or object destruction.

`pointCount` must be a positive safe integer. Supply a live buffer from the rendering device with `GPUBufferUsage.STORAGE` and capacity for at least that many packed `[x, y, z, scalar]` records, at 16 bytes per record.

## Syntax
```ts
PointCloud.setPointsBuffer(buffer: GPUBuffer, pointCount: number, opts?: { ownBuffer?: boolean }): void
pointCloud.setPointsBuffer(buffer, pointCount, opts);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `buffer` | `GPUBuffer` | Yes | GPUBuffer handle used as an external data source. |
| `pointCount` | `number` | Yes | Number of points represented by the supplied data source. |
| `opts` | `{ ownBuffer?: boolean }` | No | Set `ownBuffer: true` to transfer buffer destruction responsibility. |

## Returns
`void`

## See Also
- [createPointCloud#destroy](./createpointcloud-destroy.md)
- [createPointCloud#setColorsBuffer](./createpointcloud-setcolorsbuffer.md)
- [createPointCloud#setData](./createpointcloud-setdata.md)
