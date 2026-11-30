# createPointCloud#applyScaleStats

## Summary
createPointCloud#applyScaleStats updates the scale domain from finite `min` and `max` values. A non-null percentile pair replaces the clamp bounds. The method normalizes the result, marks uniforms dirty, and emits a `"scale"` event.

## Syntax
```ts
PointCloud.applyScaleStats(stats: ScaleStatsResult): void
pointCloud.applyScaleStats(stats);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `stats` | `ScaleStatsResult` | Yes | Precomputed scale statistics used to update transform parameters. |

## Returns
`void`

## Type Details
### ScaleStatsResult

```ts
type ScaleStatsResult = {

    count: number;

    finiteCount: number;

    min: number;

    max: number;

    percentileMin: number | null;

    percentileMax: number | null;

    histogramBins: number | null;

};
```

#### ScaleStatsResult Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `count` | `number` | Yes | Number of source records examined. Informational; this method does not use it. |
| `finiteCount` | `number` | Yes | Number of finite values found. Informational; this method does not use it. |
| `min` | `number` | Yes | Finite minimum to install as `domainMin`; ignored when non-finite. |
| `max` | `number` | Yes | Finite maximum to install as `domainMax`; ignored when non-finite. |
| `percentileMin` | <code>number &#124; null</code> | Yes | Lower clamp bound, applied only when both percentile bounds are non-null. |
| `percentileMax` | <code>number &#124; null</code> | Yes | Upper clamp bound, applied only when both percentile bounds are non-null. |
| `histogramBins` | <code>number &#124; null</code> | Yes | Histogram resolution used to produce the result; not used when applying it. |

## Example
```js
const canvas = document.querySelector("canvas");
const wgpu = await WasmGPU.create(canvas);

const pointCloud = wgpu.createPointCloud({ data: new Float32Array([0, 0, 0, 0.1, 1, 0, 0, 0.8]), scaleTransform: { mode: "linear", domainMin: 0, domainMax: 1 } });
const stats = { count: 2, finiteCount: 2, min: 0, max: 2, percentileMin: 0, percentileMax: 2, histogramBins: null };
pointCloud.applyScaleStats(stats);
console.log(pointCloud.scaleTransform.domainMax); // 2
pointCloud.destroy();
wgpu.destroy();
```

## See Also
- [createPointCloud#colormap](./createpointcloud-colormap.md)
- [createPointCloud#setScaleTransform](./createpointcloud-setscaletransform.md)
- [scale.requestStats](../interact/scale-requeststats.md)
