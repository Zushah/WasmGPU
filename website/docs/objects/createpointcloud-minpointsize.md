# createPointCloud#minPointSize

## Summary
createPointCloud#minPointSize gets or sets the minimum point diameter in pixels. Changing it marks uniforms dirty. The render payload clamps negative values to zero.

## Syntax
```ts
PointCloud.minPointSize: number
const value = pointCloud.minPointSize;
pointCloud.minPointSize = 2;
```

## Returns
`number` - The stored minimum size. The default is `1`.

## See Also
- [createPointCloud#basePointSize](./createpointcloud-basepointsize.md)
- [createPointCloud#getUniformData](./createpointcloud-getuniformdata.md)
- [createPointCloud#maxPointSize](./createpointcloud-maxpointsize.md)
