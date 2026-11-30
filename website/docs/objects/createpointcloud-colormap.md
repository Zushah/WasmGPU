# createPointCloud#colormap

## Summary
createPointCloud#colormap gets or sets the built-in name or borrowed `Colormap` for scalar rendering. It defaults to `"viridis"`. Assignment emits a `"colormap"` visual-change event.

## Syntax
```ts
PointCloud.colormap: PointCloudColormap | Colormap
const value = pointCloud.colormap;
pointCloud.colormap = "magma";
```

## Returns
`PointCloudColormap | Colormap` - Current built-in name or borrowed `Colormap` instance.

## Type Details
### PointCloudColormap

```ts
type PointCloudColormap = BuiltinColormapName;
```

### BuiltinColormapName

```ts
type BuiltinColormapName =
    | "grayscale" | "turbo" | "viridis" | "magma" | "plasma" | "inferno"
    | "cividis" | "coolwarm" | "twilight" | "hsv";
```

## See Also
- [color.map.fromStops](./color-map-fromstops.md)
- [createPointCloud#getColormapForBinding](./createpointcloud-getcolormapforbinding.md)
- [createPointCloud#onVisualChange](./createpointcloud-onvisualchange.md)
