# createPointCloud#maxPointSize

## Summary
createPointCloud#maxPointSize gets or sets the maximum point diameter in pixels. Changing it marks uniforms dirty. The render payload raises it to at least the effective minimum diameter.

## Syntax
```ts
PointCloud.maxPointSize: number
const value = pointCloud.maxPointSize;
pointCloud.maxPointSize = 24;
```

## Returns
`number` - The stored maximum size. The default is `16`.

## See Also
- [createPointCloud#basePointSize](./createpointcloud-basepointsize.md)
- [createPointCloud#getUniformData](./createpointcloud-getuniformdata.md)
- [createPointCloud#minPointSize](./createpointcloud-minpointsize.md)
