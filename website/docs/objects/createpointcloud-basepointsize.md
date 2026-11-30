# createPointCloud#basePointSize

## Summary
createPointCloud#basePointSize gets or sets the nominal point diameter in pixels. Changing it marks uniforms dirty. The render payload clamps negative values to zero.

## Syntax
```ts
PointCloud.basePointSize: number
const value = pointCloud.basePointSize;
pointCloud.basePointSize = 6;
```

## Returns
`number` - Current base size. The default is `2`.

## See Also
- [createPointCloud#dirtyUniforms](./createpointcloud-dirtyuniforms.md)
- [createPointCloud#getUniformData](./createpointcloud-getuniformdata.md)
- [createPointCloud#minPointSize](./createpointcloud-minpointsize.md)
- [createPointCloud#maxPointSize](./createpointcloud-maxpointsize.md)
