# geometry.parametricSurface

## Summary
geometry.parametricSurface samples a 2D or 3D function over a UV grid and computes indexed triangles, normals, and texture coordinates. Both parameter ranges default to `[0, 1]`, resolution to `128 × 128`, and cells touching non-finite samples are skipped by default.

## Syntax
```ts
WasmGPU.geometry.parametricSurface(descriptor: ParametricSurfaceDescriptor): Geometry
const result = wgpu.geometry.parametricSurface(descriptor);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `descriptor` | `ParametricSurfaceDescriptor` | Yes | 3D sampling function, U/V ranges, grid resolution, sidedness, and invalid-cell policy. |

## Returns
`Geometry` - Indexed sampled surface with computed normals, UVs, and bounds.

## Type Details
### ParametricSurfaceDescriptor

```ts
type ParametricSurfaceDescriptor = {

    f: (u: number, v: number) => [number, number] | [number, number, number];

    uMin?: number;

    uMax?: number;

    vMin?: number;

    vMax?: number;

    uSegments?: number;

    vSegments?: number;

    plane?: "xy" | "xz" | "yz";

    skipInvalid?: boolean;

    doubleSided?: boolean;
    color?: GeometryColorDescriptor<"u" | "v" | "x" | "y" | "z", [u: number, v: number, x: number, y: number, z: number]>;

};
```

#### ParametricSurfaceDescriptor Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `f` | <code>(u: number, v: number) =&gt; [number, number] &#124; [number, number, number]</code> | Yes | Sampling callback used during procedural curve/surface generation. |
| `uMin` | `number` | No | Lower bound of the sampled U interval. |
| `uMax` | `number` | No | Upper bound of the sampled U interval. |
| `vMin` | `number` | No | Lower bound of the sampled V interval. |
| `vMax` | `number` | No | Upper bound of the sampled V interval. |
| `uSegments` | `number` | No | Number of subdivisions along U. |
| `vSegments` | `number` | No | Number of subdivisions along V. |
| `plane` | <code>&quot;xy&quot; &#124; &quot;xz&quot; &#124; &quot;yz&quot;</code> | No | Plane in which 2D procedural geometry is embedded (`xy`, `xz`, or `yz`). |
| `skipInvalid` | `boolean` | No | Whether cells touching non-finite callback results are omitted. |
| `doubleSided` | `boolean` | No | Whether indices are emitted for both winding directions. |

Subdivisions are rounded down and clamped to at least one. `doubleSided` defaults to `false`. Setting `skipInvalid: false` keeps triangles touching invalid samples and uses fallback positions for those samples. The default XY plane preserves callback XYZ. Two-coordinate callbacks use a local Z of zero. XZ maps local XYZ to XZY and YZ to ZXY.

### Scalar coloring

`color` optionally bakes linear vertex RGBA and retains one scalar value per vertex. The selector `by` takes a listed key or a callback receiving the same coordinates. The colormap defaults to `"viridis"` and must support CPU sampling. If omitted, `range` spans the finite sampled values. Supply two finite endpoints to set the range, or identical endpoints to sample its midpoint. A non-finite color sample is transparent.

The default color selector is `"z"`. The callback receives `(u, v, x, y, z)` before plane mapping. Manage the result's reference as for other geometry. The same factory is available on the named `Geometry` class.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const surface = wgpu.geometry.parametricSurface({ f: (u, v) => [u, v, u * v], uSegments: 16, vSegments: 16, color: { by: "z" } });
console.log(surface.values?.length);
surface.destroy();
```

## See Also
- [geometry.box](./geometry-box.md)
- [geometry.cartesianCurve](./geometry-cartesiancurve.md)
- [geometry.cartesianSurface](./geometry-cartesiansurface.md)
- [geometry.circle](./geometry-circle.md)
- [geometry.custom](./geometry-custom.md)
- [geometry.cylinder](./geometry-cylinder.md)
- [geometry.ellipse](./geometry-ellipse.md)
- [geometry.line](./geometry-line.md)
- [geometry.parametricCurve](./geometry-parametriccurve.md)
- [geometry.plane](./geometry-plane.md)
- [geometry.point](./geometry-point.md)
- [geometry.prism](./geometry-prism.md)
- [geometry#values](./geometry-values.md)
