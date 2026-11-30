# geometry.cartesianSurface

## Summary
geometry.cartesianSurface samples a height function over a rectangular grid and computes indexed triangles, normals, and UVs. It defaults to `[-1, 1]` on both inputs, `128 × 128` cells, and the XZ plane; cells touching non-finite samples are skipped by default.

## Syntax
```ts
WasmGPU.geometry.cartesianSurface(descriptor: CartesianSurfaceDescriptor): Geometry
const result = wgpu.geometry.cartesianSurface(descriptor);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `descriptor` | `CartesianSurfaceDescriptor` | Yes | Height function, sampled X/Z ranges, grid resolution, coordinate plane, sidedness, and invalid-cell policy. |

## Returns
`Geometry` - Indexed sampled surface with computed normals, UVs, and bounds.

## Type Details
### CartesianSurfaceDescriptor

```ts
type CartesianSurfaceDescriptor = {

    f: (x: number, z: number) => number;

    xMin?: number;

    xMax?: number;

    zMin?: number;

    zMax?: number;

    xSegments?: number;

    zSegments?: number;

    plane?: "xy" | "xz" | "yz";

    skipInvalid?: boolean;

    doubleSided?: boolean;
    heightScale?: number;
    color?: GeometryColorDescriptor<"x" | "z" | "y", [x: number, z: number, y: number]>;

};
```

#### CartesianSurfaceDescriptor Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `f` | `(x: number, z: number) => number` | Yes | Sampling callback used during procedural curve/surface generation. |
| `xMin` | `number` | No | Lower bound of the sampled X interval. |
| `xMax` | `number` | No | Upper bound of the sampled X interval. |
| `zMin` | `number` | No | Lower bound of the sampled Z interval. |
| `zMax` | `number` | No | Upper bound of the sampled Z interval. |
| `xSegments` | `number` | No | Number of subdivisions along X. |
| `zSegments` | `number` | No | Number of subdivisions along Z. |
| `plane` | <code>&quot;xy&quot; &#124; &quot;xz&quot; &#124; &quot;yz&quot;</code> | No | Plane in which 2D procedural geometry is embedded (`xy`, `xz`, or `yz`). |
| `skipInvalid` | `boolean` | No | Whether cells touching non-finite callback results are omitted. |
| `doubleSided` | `boolean` | No | Whether indices are emitted for both winding directions. |

Subdivisions are rounded down and clamped to at least one. `doubleSided` defaults to `false`. Setting `skipInvalid: false` keeps triangles touching invalid samples and uses fallback positions for those samples. In the default XZ plane, the callback height is on Y. The XY and YZ options put height on Z and X, respectively. `heightScale` must be finite and defaults to one. It scales the vertex height before normals are computed and leaves the color input value unchanged.

### Scalar coloring

`color` optionally bakes linear vertex RGBA and retains one scalar value per vertex. The selector `by` takes a listed key or a callback receiving the same coordinates. The colormap defaults to `"viridis"` and must support CPU sampling. If omitted, `range` spans the finite sampled values. Supply two finite endpoints to set the range, or identical endpoints to sample its midpoint. A non-finite color sample is transparent.

```ts
type GeometryColorDescriptor<K extends string = string, A extends number[] = number[]> = {
    by?: K | ((...args: A) => number);
    colormap?: BuiltinColormapName | Colormap;
    range?: [number, number];
};
```

The default color selector is `"y"`. The callback receives `(x, z, y)` with the raw height `y` before scaling. Manage the result's reference as for other geometry. The same factory is available on the named `Geometry` class.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const surface = wgpu.geometry.cartesianSurface({ f: (x, z) => Math.sin(x) * Math.cos(z), xSegments: 20, zSegments: 20, heightScale: 0.5, color: { by: "y" } });
console.log(surface.values?.length);
surface.destroy();
```

## See Also
- [geometry.box](./geometry-box.md)
- [geometry.cartesianCurve](./geometry-cartesiancurve.md)
- [geometry.circle](./geometry-circle.md)
- [geometry.custom](./geometry-custom.md)
- [geometry.cylinder](./geometry-cylinder.md)
- [geometry.ellipse](./geometry-ellipse.md)
- [geometry.line](./geometry-line.md)
- [geometry.parametricCurve](./geometry-parametriccurve.md)
- [geometry.parametricSurface](./geometry-parametricsurface.md)
- [geometry.plane](./geometry-plane.md)
- [geometry.point](./geometry-point.md)
- [geometry.prism](./geometry-prism.md)
- [geometry#values](./geometry-values.md)
