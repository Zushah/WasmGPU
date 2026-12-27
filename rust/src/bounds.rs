/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

use crate::shared::{
    DriverCall, f32_slice, f32_slice_mut, f64_slice, f64_slice_mut, read_f32_array, read_f64_array,
    u32_slice, with_driver_call,
};

pub(crate) const SKIPPED_JOINT: u32 = u32::MAX;

#[derive(Clone, Copy, Debug, PartialEq)]
pub(crate) struct BoundsResult {
    pub(crate) min: [f32; 3],
    pub(crate) max: [f32; 3],
    pub(crate) center: [f32; 3],
    pub(crate) radius: f32,
}

impl BoundsResult {
    pub(crate) const ZERO: Self = Self {
        min: [0.0; 3],
        max: [0.0; 3],
        center: [0.0; 3],
        radius: 0.0,
    };
}

pub(crate) fn bounds_positions_stride(
    points: &[f32],
    count: usize,
    stride_f32: usize,
) -> BoundsResult {
    if count == 0 || stride_f32 < 3 || points.len() < count.saturating_mul(stride_f32) {
        return BoundsResult::ZERO;
    }
    let mut min = [points[0], points[1], points[2]];
    let mut max = min;
    for point in points.chunks_exact(stride_f32).take(count) {
        for axis in 0..3 {
            min[axis] = min[axis].min(point[axis]);
            max[axis] = max[axis].max(point[axis]);
        }
    }
    let center = [
        0.5 * (min[0] + max[0]),
        0.5 * (min[1] + max[1]),
        0.5 * (min[2] + max[2]),
    ];
    let mut max_r2 = 0.0f32;
    for point in points.chunks_exact(stride_f32).take(count) {
        let dx = point[0] - center[0];
        let dy = point[1] - center[1];
        let dz = point[2] - center[2];
        max_r2 = max_r2.max(dx * dx + dy * dy + dz * dz);
    }
    BoundsResult {
        min,
        max,
        center,
        radius: max_r2.sqrt(),
    }
}

unsafe fn write_bounds(
    call: DriverCall<'_>,
    out_box_min_ptr: u32,
    out_box_max_ptr: u32,
    out_sphere_center_ptr: u32,
    out_sphere_radius_ptr: u32,
    bounds: BoundsResult,
) {
    unsafe {
        f32_slice_mut(call, out_box_min_ptr, 3).copy_from_slice(&bounds.min);
        f32_slice_mut(call, out_box_max_ptr, 3).copy_from_slice(&bounds.max);
        f32_slice_mut(call, out_sphere_center_ptr, 3).copy_from_slice(&bounds.center);
        f32_slice_mut(call, out_sphere_radius_ptr, 1)[0] = bounds.radius;
    }
}

#[inline(always)]
unsafe fn write_zero_bounds(
    call: DriverCall<'_>,
    out_box_min_ptr: u32,
    out_box_max_ptr: u32,
    out_sphere_center_ptr: u32,
    out_sphere_radius_ptr: u32,
) {
    unsafe {
        write_bounds(
            call,
            out_box_min_ptr,
            out_box_max_ptr,
            out_sphere_center_ptr,
            out_sphere_radius_ptr,
            BoundsResult::ZERO,
        );
    }
}

#[inline(always)]
unsafe fn compute_bounds_positions_stride(
    call: DriverCall<'_>,
    out_box_min_ptr: u32,
    out_box_max_ptr: u32,
    out_sphere_center_ptr: u32,
    out_sphere_radius_ptr: u32,
    points_ptr: u32,
    count: usize,
    stride_f32: usize,
) {
    if count == 0 {
        unsafe {
            write_zero_bounds(
                call,
                out_box_min_ptr,
                out_box_max_ptr,
                out_sphere_center_ptr,
                out_sphere_radius_ptr,
            );
        }
        return;
    }
    let points = unsafe { f32_slice(call, points_ptr, count * stride_f32) };
    let bounds = bounds_positions_stride(points, count, stride_f32);
    unsafe {
        write_bounds(
            call,
            out_box_min_ptr,
            out_box_max_ptr,
            out_sphere_center_ptr,
            out_sphere_radius_ptr,
            bounds,
        );
    }
}

#[inline(always)]
pub(crate) fn rotate_vector_by_quat(
    vx: f32,
    vy: f32,
    vz: f32,
    qx: f32,
    qy: f32,
    qz: f32,
    qw: f32,
) -> (f32, f32, f32) {
    let tx = 2.0 * ((qy * vz) - (qz * vy));
    let ty = 2.0 * ((qz * vx) - (qx * vz));
    let tz = 2.0 * ((qx * vy) - (qy * vx));
    let out_x = vx + (qw * tx) + ((qy * tz) - (qz * ty));
    let out_y = vy + (qw * ty) + ((qz * tx) - (qx * tz));
    let out_z = vz + (qw * tz) + ((qx * ty) - (qy * tx));
    (out_x, out_y, out_z)
}

pub(crate) fn bounds_glyphs(
    positions: &[f32],
    scales: &[f32],
    rotations: Option<&[f32]>,
    count: usize,
    glyph_center: &[f32; 3],
    glyph_radius: f32,
) -> BoundsResult {
    if count == 0 || positions.len() < count * 4 || scales.len() < count * 4 {
        return BoundsResult::ZERO;
    }
    if rotations.is_some_and(|values| values.len() < count * 4) {
        return BoundsResult::ZERO;
    }
    let positions = &positions.as_chunks::<4>().0[..count];
    let scales = &scales.as_chunks::<4>().0[..count];
    let rotations = rotations.map(|values| &values.as_chunks::<4>().0[..count]);
    let mut min = [f32::INFINITY; 3];
    let mut max = [f32::NEG_INFINITY; 3];
    for (i, (&[px, py, pz, _], &[sx, sy, sz, _])) in positions.iter().zip(scales).enumerate() {
        let sx = sx.abs();
        let sy = sy.abs();
        let sz = sz.abs();
        let mut center = [
            glyph_center[0] * sx,
            glyph_center[1] * sy,
            glyph_center[2] * sz,
        ];
        if let Some(rot) = rotations {
            let [qx, qy, qz, qw] = rot[i];
            let rotated = rotate_vector_by_quat(center[0], center[1], center[2], qx, qy, qz, qw);
            center = [rotated.0, rotated.1, rotated.2];
        }
        let world_center = [px + center[0], py + center[1], pz + center[2]];
        let radius = glyph_radius * sx.max(sy).max(sz);
        for axis in 0..3 {
            min[axis] = min[axis].min(world_center[axis] - radius);
            max[axis] = max[axis].max(world_center[axis] + radius);
        }
    }
    let center = [
        0.5 * (min[0] + max[0]),
        0.5 * (min[1] + max[1]),
        0.5 * (min[2] + max[2]),
    ];
    let extent = [max[0] - center[0], max[1] - center[1], max[2] - center[2]];
    BoundsResult {
        min,
        max,
        center,
        radius: (extent[0] * extent[0] + extent[1] * extent[1] + extent[2] * extent[2]).sqrt(),
    }
}

#[inline(always)]
fn min_or_nan(a: f64, b: f64) -> f64 {
    if b < a || b.is_nan() { b } else { a }
}

#[inline(always)]
fn max_or_nan(a: f64, b: f64) -> f64 {
    if b > a || b.is_nan() { b } else { a }
}

pub(crate) fn bounds_transformed_boxes(
    boxes: impl Iterator<Item = ([f32; 16], [f64; 6])>,
) -> [f64; 6] {
    let mut min = [f64::INFINITY; 4];
    let mut max = [f64::NEG_INFINITY; 4];
    let mut nan = [0.0f64; 8];
    for (matrix, local) in boxes {
        let mut middle: [f64; 4] = core::array::from_fn(|lane| f64::from(matrix[12 + lane]));
        let mut reach = [0.0f64; 4];
        for column in 0..3 {
            let center = (local[column] + local[column + 3]) * 0.5;
            let extent = (local[column + 3] - local[column]) * 0.5;
            for lane in 0..4 {
                let value = f64::from(matrix[column * 4 + lane]);
                middle[lane] += value * center;
                reach[lane] += value.abs() * extent;
            }
        }
        for lane in 0..4 {
            let (low, high) = (middle[lane] - reach[lane], middle[lane] + reach[lane]);
            min[lane] = if low < min[lane] { low } else { min[lane] };
            max[lane] = if high > max[lane] { high } else { max[lane] };
            nan[lane] = if low.is_nan() { low } else { nan[lane] };
            nan[lane + 4] = if high.is_nan() { high } else { nan[lane + 4] };
        }
    }
    core::array::from_fn(|i| {
        let (bound, nan) = if i < 3 {
            (min[i], nan[i])
        } else {
            (max[i - 3], nan[i + 1])
        };
        if nan.is_nan() { nan } else { bound }
    })
}

#[inline(always)]
pub(crate) fn project_skinned_sphere(
    direction: [f64; 4],
    world: &[f32; 16],
    inv_bind: &[f32; 16],
    center: [f64; 3],
    radius: f64,
) -> (f64, f64) {
    let [nx, ny, nz, nw] = direction;
    let w = world.map(f64::from);
    let b = inv_bind.map(f64::from);
    let jx = nx * w[0] + ny * w[1] + nz * w[2];
    let jy = nx * w[4] + ny * w[5] + nz * w[6];
    let jz = nx * w[8] + ny * w[9] + nz * w[10];
    let jw = nx * w[12] + ny * w[13] + nz * w[14] + nw;
    let x = jx * b[0] + jy * b[1] + jz * b[2];
    let y = jx * b[4] + jy * b[5] + jz * b[6];
    let z = jx * b[8] + jy * b[9] + jz * b[10];
    let distance =
        x * center[0] + y * center[1] + z * center[2] + jx * b[12] + jy * b[13] + jz * b[14] + jw;
    (distance, radius * (x * x + y * y + z * z).sqrt())
}

pub(crate) fn bounds_skinned_extent(
    axis: [f64; 3],
    joints: impl Iterator<Item = ([f32; 16], [f32; 16])>,
    center: [f64; 3],
    radius: f64,
) -> [f64; 2] {
    let direction = [axis[0], axis[1], axis[2], 0.0];
    let mut min = f64::INFINITY;
    let mut max = f64::NEG_INFINITY;
    for (world, inv_bind) in joints {
        let (distance, reach) =
            project_skinned_sphere(direction, &world, &inv_bind, center, radius);
        min = min_or_nan(min, distance - reach);
        max = max_or_nan(max, distance + reach);
    }
    [min, max]
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn bounds_world_union(out_box_ptr: u32, pairs_ptr: u32, count: u32) -> u32 {
    with_driver_call(|call| unsafe {
        if out_box_ptr == 0 || pairs_ptr == 0 {
            return 0;
        }
        let (pairs, _) = u32_slice(call, pairs_ptr, count as usize * 2).as_chunks::<2>();
        let bounds =
            bounds_transformed_boxes(pairs.iter().map(|&[matrix_ptr, box_ptr]| {
                (read_f32_array(matrix_ptr), read_f64_array(box_ptr))
            }));
        f64_slice_mut(call, out_box_ptr, 6).copy_from_slice(&bounds);
        0
    })
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn bounds_skinned_extents(
    out_ptr: u32,
    axes_ptr: u32,
    axis_count: u32,
    world_base_ptr: u32,
    joint_indices_ptr: u32,
    inv_bind_ptr: u32,
    joint_count: u32,
    cx: f64,
    cy: f64,
    cz: f64,
    radius: f64,
) -> u32 {
    with_driver_call(|call| unsafe {
        if out_ptr == 0 || axes_ptr == 0 || world_base_ptr == 0 {
            return 0;
        }
        let joint_count = joint_count as usize;
        if joint_count > 0 && (joint_indices_ptr == 0 || inv_bind_ptr == 0) {
            return 0;
        }
        let joint_indices: &[u32] = if joint_count > 0 {
            u32_slice(call, joint_indices_ptr, joint_count)
        } else {
            &[]
        };
        let axis_count = axis_count as usize;
        let (axes, _) = f64_slice(call, axes_ptr, axis_count * 3).as_chunks::<3>();
        let (out, _) = f64_slice_mut(call, out_ptr, axis_count * 2).as_chunks_mut::<2>();
        for (extent, &axis) in out.iter_mut().zip(axes) {
            let joints = joint_indices
                .iter()
                .enumerate()
                .filter(|&(_, &index)| index != SKIPPED_JOINT)
                .map(|(joint, &index)| {
                    (
                        read_f32_array(world_base_ptr + index * 64),
                        read_f32_array(inv_bind_ptr + joint as u32 * 64),
                    )
                });
            *extent = bounds_skinned_extent(axis, joints, [cx, cy, cz], radius);
        }
        0
    })
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn bounds_pointcloud_xyzs(
    out_box_min_ptr: u32,
    out_box_max_ptr: u32,
    out_sphere_center_ptr: u32,
    out_sphere_radius_ptr: u32,
    points_ptr: u32,
    point_count: u32,
    stride_f32: u32,
) -> u32 {
    with_driver_call(|call| unsafe {
        if out_box_min_ptr == 0
            || out_box_max_ptr == 0
            || out_sphere_center_ptr == 0
            || out_sphere_radius_ptr == 0
            || points_ptr == 0
        {
            return 0;
        }
        let count = point_count as usize;
        if count == 0 {
            write_zero_bounds(
                call,
                out_box_min_ptr,
                out_box_max_ptr,
                out_sphere_center_ptr,
                out_sphere_radius_ptr,
            );
            return 0;
        }
        let stride = stride_f32 as usize;
        if stride < 3 {
            write_zero_bounds(
                call,
                out_box_min_ptr,
                out_box_max_ptr,
                out_sphere_center_ptr,
                out_sphere_radius_ptr,
            );
            return 0;
        }
        compute_bounds_positions_stride(
            call,
            out_box_min_ptr,
            out_box_max_ptr,
            out_sphere_center_ptr,
            out_sphere_radius_ptr,
            points_ptr,
            count,
            stride,
        );
        0
    })
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn bounds_geometry_positions(
    out_box_min_ptr: u32,
    out_box_max_ptr: u32,
    out_sphere_center_ptr: u32,
    out_sphere_radius_ptr: u32,
    positions_ptr: u32,
    vertex_count: u32,
) -> u32 {
    with_driver_call(|call| unsafe {
        if out_box_min_ptr == 0
            || out_box_max_ptr == 0
            || out_sphere_center_ptr == 0
            || out_sphere_radius_ptr == 0
            || positions_ptr == 0
        {
            return 0;
        }
        compute_bounds_positions_stride(
            call,
            out_box_min_ptr,
            out_box_max_ptr,
            out_sphere_center_ptr,
            out_sphere_radius_ptr,
            positions_ptr,
            vertex_count as usize,
            3,
        );
        0
    })
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn bounds_glyph_instances(
    out_box_min_ptr: u32,
    out_box_max_ptr: u32,
    out_sphere_center_ptr: u32,
    out_sphere_radius_ptr: u32,
    positions_ptr: u32,
    scales_ptr: u32,
    rotations_ptr: u32,
    instance_count: u32,
    glyph_center_ptr: u32,
    glyph_radius: f32,
) -> u32 {
    with_driver_call(|call| unsafe {
        if out_box_min_ptr == 0
            || out_box_max_ptr == 0
            || out_sphere_center_ptr == 0
            || out_sphere_radius_ptr == 0
            || positions_ptr == 0
            || scales_ptr == 0
            || glyph_center_ptr == 0
        {
            return 0;
        }
        let count = instance_count as usize;
        if count == 0 {
            write_zero_bounds(
                call,
                out_box_min_ptr,
                out_box_max_ptr,
                out_sphere_center_ptr,
                out_sphere_radius_ptr,
            );
            return 0;
        }
        let positions = f32_slice(call, positions_ptr, count * 4);
        let scales = f32_slice(call, scales_ptr, count * 4);
        let rotations = if rotations_ptr != 0 {
            Some(f32_slice(call, rotations_ptr, count * 4))
        } else {
            None
        };
        let glyph_center = f32_slice(call, glyph_center_ptr, 3);
        let center = [glyph_center[0], glyph_center[1], glyph_center[2]];
        let bounds = bounds_glyphs(positions, scales, rotations, count, &center, glyph_radius);
        write_bounds(
            call,
            out_box_min_ptr,
            out_box_max_ptr,
            out_sphere_center_ptr,
            out_sphere_radius_ptr,
            bounds,
        );
        0
    })
}
