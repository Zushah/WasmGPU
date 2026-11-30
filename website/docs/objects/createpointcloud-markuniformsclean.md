# createPointCloud#markUniformsClean

## Summary
createPointCloud#markUniformsClean clears the uniform dirty flag. The renderer clears it after writing [getUniformData](./createpointcloud-getuniformdata.md) to the GPU. In a custom pass, clear it after writing the current snapshot so pending changes reach the GPU.

## Syntax
```ts
PointCloud.markUniformsClean(): void
pointCloud.markUniformsClean();
```

## Returns
`void`

## See Also
- [createPointCloud#dirtyUniforms](./createpointcloud-dirtyuniforms.md)
- [createPointCloud#getUniformData](./createpointcloud-getuniformdata.md)
