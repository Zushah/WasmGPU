# geometry.cartesianCurve

## Summary
geometry.cartesianCurve samples `y = f(x)` and generates an indexed curve geometry along the selected plane. It defaults to `x ∈ [-1, 1]`, 256 segments, radius `0.01`, and 8 radial segments; non-finite samples split the tube by default.

## Syntax
```ts
WasmGPU.geometry.cartesianCurve(descriptor: CartesianCurveDescriptor): Geometry
const result = wgpu.geometry.cartesianCurve(descriptor);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `descriptor` | `CartesianCurveDescriptor` | Yes | Height function, X interval, tube tessellation, orientation, closure, and invalid-sample policy. |

## Returns
`Geometry` - Indexed mesh for the finite sampled curve runs. Manage its reference as for other geometry. The same factory is available on the named `Geometry` class.

## Type Details
### CartesianCurveDescriptor

```ts
type CartesianCurveDescriptor = {

    f: (x: number) => number;

    xMin?: number;

    xMax?: number;

    segments?: number;

    radius?: number;

    radialSegments?: number;

    closed?: boolean;

    plane?: "xy" | "xz" | "yz";

    up?: [number, number, number];

    breakOnInvalid?: boolean;
    profile?: CurveProfile;
    profileSides?: number;
    profileRotation?: number;
    doubleSided?: boolean;
    endcaps?: boolean;
    color?: GeometryColorDescriptor<"x" | "y", [x: number, y: number]>;

};
```

#### CartesianCurveDescriptor Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `f` | `(x: number) => number` | Yes | Sampling callback used during procedural curve/surface generation. |
| `xMin` | `number` | No | First sampled X coordinate. |
| `xMax` | `number` | No | Last sampled X coordinate. |
| `segments` | `number` | No | Subdivision count controlling tessellation density. |
| `radius` | `number` | No | Radius value used by circular/spherical primitives. |
| `radialSegments` | `number` | No | Radial subdivision count for cylindrical/tube geometries. |
| `closed` | `boolean` | No | Whether to connect the final sample back to the first. |
| `plane` | <code>&quot;xy&quot; &#124; &quot;xz&quot; &#124; &quot;yz&quot;</code> | No | Plane in which 2D procedural geometry is embedded (`xy`, `xz`, or `yz`). |
| `up` | `[number, number, number]` | No | Reference up-direction used when generating tube/ribbon frames. |
| `breakOnInvalid` | `boolean` | No | Whether non-finite callback results split the curve into separate runs. |

Segments default to 256, floored and clamped to at least two. The cross-section radius defaults to `0.01`. The default XY plane places the two coordinates on X and Y. Use XZ or YZ to place them on those axes. The reference up-direction is in the same local frame and defaults to `[0, 0, 1]`.

### Curve profiles

The default `profile: "3d"` and `profileSides: 1` draw a round tube. The tube uses eight `radialSegments` by default, floored and clamped to at least three. Use a side count of three or more for a polygonal tube. Use `profile: "2d"` for a ribbon, with `profileSides: 2` or omitted. Other combinations throw.

`profileRotation` is a finite rotation in radians about the curve tangent and defaults to zero. `doubleSided` defaults to `true` for ribbons and applies only to ribbons. `endcaps` defaults to `true` for open tube runs. A `closed` curve defaults to `false`. With valid samples it joins the final segment back to the first sample. With invalid samples, the default `breakOnInvalid: true` splits the curve and caps each open tube run.

### Scalar coloring

`color` optionally bakes linear vertex RGBA and retains one scalar value per vertex. The selector `by` takes a listed key or a callback receiving the same coordinates. The colormap defaults to `"viridis"` and must support CPU sampling. If omitted, `range` spans the finite sampled values. Supply two finite endpoints to set the range, or identical endpoints to sample its midpoint. A non-finite color sample is transparent.

The default color selector is `"y"`. The callback receives `(x, y)` before plane mapping. See [geometry.cartesianSurface](./geometry-cartesiansurface.md) for the shared color descriptor.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const curve = wgpu.geometry.cartesianCurve({ f: x => Math.sin(x), xMin: -3, xMax: 3, segments: 48, profile: "2d", color: { by: "y" } });
console.log(curve.vertexCount);
curve.destroy();
```

## See Also
- [geometry.box](./geometry-box.md)
- [geometry.cartesianSurface](./geometry-cartesiansurface.md)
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
