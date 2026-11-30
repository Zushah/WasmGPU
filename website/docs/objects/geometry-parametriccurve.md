# geometry.parametricCurve

## Summary
geometry.parametricCurve samples a 2D or 3D function and generates an indexed curve geometry. It defaults to `t ∈ [0, 1]`, 256 segments, radius `0.01`, and 8 radial segments; non-finite samples split the tube by default.

## Syntax
```ts
WasmGPU.geometry.parametricCurve(descriptor: ParametricCurveDescriptor): Geometry
const result = wgpu.geometry.parametricCurve(descriptor);
```

## Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `descriptor` | `ParametricCurveDescriptor` | Yes | 2D/3D sampling function, parameter interval, tube tessellation, orientation, closure, and invalid-sample policy. |

## Returns
`Geometry` - Indexed mesh for the finite sampled curve runs. Manage its reference as for other geometry. The same factory is available on the named `Geometry` class.

## Type Details
### ParametricCurveDescriptor

```ts
type ParametricCurveDescriptor = {

    f: (t: number) => [number, number] | [number, number, number];

    tMin?: number;

    tMax?: number;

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
    color?: GeometryColorDescriptor<"t" | "x" | "y" | "z", [t: number, x: number, y: number, z: number]>;

};
```

#### ParametricCurveDescriptor Fields
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `f` | <code>(t: number) =&gt; [number, number] &#124; [number, number, number]</code> | Yes | Sampling callback used during procedural curve/surface generation. |
| `tMin` | `number` | No | First sampled parameter value. |
| `tMax` | `number` | No | Last sampled parameter value. |
| `segments` | `number` | No | Subdivision count controlling tessellation density. |
| `radius` | `number` | No | Radius value used by circular/spherical primitives. |
| `radialSegments` | `number` | No | Radial subdivision count for cylindrical/tube geometries. |
| `closed` | `boolean` | No | Whether to connect the final sample back to the first. |
| `plane` | <code>&quot;xy&quot; &#124; &quot;xz&quot; &#124; &quot;yz&quot;</code> | No | Plane in which 2D procedural geometry is embedded (`xy`, `xz`, or `yz`). |
| `up` | `[number, number, number]` | No | Reference up-direction used when generating tube/ribbon frames. |
| `breakOnInvalid` | `boolean` | No | Whether non-finite callback results split the curve into separate runs. |

Segments default to 256, floored and clamped to at least two. The cross-section radius defaults to `0.01`. A two-coordinate sample has a third local coordinate of zero. The default XY plane preserves local XYZ. XZ maps local XYZ to XZY and YZ to ZXY. Callback coordinates for coloring are in the local frame. The reference up-direction defaults to `[0, 0, 1]` for two-coordinate samples and `[0, 1, 0]` for three-coordinate samples.

### Curve profiles

The default `profile: "3d"` and `profileSides: 1` draw a round tube. The tube uses eight `radialSegments` by default, floored and clamped to at least three. Use a side count of three or more for a polygonal tube. Use `profile: "2d"` for a ribbon, with `profileSides: 2` or omitted. Other combinations throw.

`profileRotation` is a finite rotation in radians about the curve tangent and defaults to zero. `doubleSided` defaults to `true` for ribbons and applies only to ribbons. `endcaps` defaults to `true` for open tube runs. A `closed` curve defaults to `false`. With valid samples it joins the final segment back to the first sample. With invalid samples, the default `breakOnInvalid: true` splits the curve and caps each open tube run.

### Scalar coloring

`color` optionally bakes linear vertex RGBA and retains one scalar value per vertex. The selector `by` takes a listed key or a callback receiving the same coordinates. The colormap defaults to `"viridis"` and must support CPU sampling. If omitted, `range` spans the finite sampled values. Supply two finite endpoints to set the range, or identical endpoints to sample its midpoint. A non-finite color sample is transparent.

The default color selector is `"t"`. The callback receives `(t, x, y, z)` before plane mapping. See [geometry.cartesianSurface](./geometry-cartesiansurface.md) for the shared color descriptor.

## Example
```js
const wgpu = await WasmGPU.create(document.querySelector("canvas"));
const curve = wgpu.geometry.parametricCurve({ f: t => [Math.cos(t), Math.sin(t), t / 6], tMax: 6, segments: 64, profileSides: 4, color: { by: "t" } });
console.log(curve.vertexCount);
curve.destroy();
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
- [geometry.parametricSurface](./geometry-parametricsurface.md)
- [geometry.plane](./geometry-plane.md)
- [geometry.point](./geometry-point.md)
- [geometry.prism](./geometry-prism.md)
