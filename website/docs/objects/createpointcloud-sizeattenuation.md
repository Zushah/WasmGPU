# createPointCloud#sizeAttenuation

## Summary
createPointCloud#sizeAttenuation gets or sets the distance-scaling factor for point size. Values at or below zero give a fixed base diameter. Positive values scale the base diameter by `sizeAttenuation / distance` before size clamping. Changing it marks uniforms dirty.

## Syntax
```ts
PointCloud.sizeAttenuation: number
const value = pointCloud.sizeAttenuation;
pointCloud.sizeAttenuation = 0;
```

## Returns
`number` - The stored attenuation. The default is `1`.

## See Also
- [createPointCloud#basePointSize](./createpointcloud-basepointsize.md)
- [createPointCloud#getUniformData](./createpointcloud-getuniformdata.md)
