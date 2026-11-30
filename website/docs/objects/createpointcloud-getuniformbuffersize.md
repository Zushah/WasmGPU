# createPointCloud#getUniformBufferSize

## Summary

createPointCloud#getUniformBufferSize gives the byte count to allocate when uploading [getUniformData](./createpointcloud-getuniformdata.md) in a custom pass.

## Syntax
```ts
PointCloud.getUniformBufferSize(): number
const result = pointCloud.getUniformBufferSize();
```

## Returns
`number` - `112` bytes for 28 `f32` values.

## See Also
- [createPointCloud#getUniformData](./createpointcloud-getuniformdata.md)
