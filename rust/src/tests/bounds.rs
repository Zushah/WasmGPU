/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

use crate::bounds::{
    BoundsResult, bounds_glyphs, bounds_positions_stride, bounds_skinned_extent,
    bounds_transformed_boxes, rotate_vector_by_quat,
};
use crate::mat4::mat4f_identity_arr;
use crate::tests::common::{assert_approx, assert_slice_approx};

#[test]
fn position_bounds_cover_empty_invalid_interleaved_and_asymmetric_data() {
    assert_eq!(bounds_positions_stride(&[], 0, 3), BoundsResult::ZERO);
    assert_eq!(
        bounds_positions_stride(&[1.0, 2.0], 1, 2),
        BoundsResult::ZERO
    );
    let points = [-2.0, 1.0, 5.0, 99.0, 4.0, -3.0, 1.0, 98.0];
    let bounds = bounds_positions_stride(&points, 2, 4);
    assert_eq!(bounds.min, [-2.0, -3.0, 1.0]);
    assert_eq!(bounds.max, [4.0, 1.0, 5.0]);
    assert_eq!(bounds.center, [1.0, -1.0, 3.0]);
    assert_approx(bounds.radius, 17.0f32.sqrt(), 1e-6);
}

#[test]
fn glyph_bounds_apply_absolute_scale_optional_rotation_and_center_offset() {
    let positions = [1.0, 2.0, 3.0, 0.0];
    let scales = [-2.0, 1.0, 3.0, 0.0];
    let bounds = bounds_glyphs(&positions, &scales, None, 1, &[1.0, 0.0, 0.0], 0.5);
    assert_eq!(bounds.min, [1.5, 0.5, 1.5]);
    assert_eq!(bounds.max, [4.5, 3.5, 4.5]);
    assert_eq!(bounds.center, [3.0, 2.0, 3.0]);
    let half = core::f32::consts::FRAC_1_SQRT_2;
    let rotations = [0.0, 0.0, half, half];
    let rotated = bounds_glyphs(
        &positions,
        &scales,
        Some(&rotations),
        1,
        &[1.0, 0.0, 0.0],
        0.0,
    );
    assert_slice_approx(&rotated.center, &[1.0, 4.0, 3.0], 1e-5);
    assert_eq!(
        bounds_glyphs(&[], &[], None, 0, &[0.0; 3], 1.0),
        BoundsResult::ZERO
    );
}

#[test]
fn quaternion_rotation_preserves_vector_length() {
    let half = core::f32::consts::FRAC_1_SQRT_2;
    let rotated = rotate_vector_by_quat(1.0, 0.0, 0.0, 0.0, 0.0, half, half);
    assert_slice_approx(&[rotated.0, rotated.1, rotated.2], &[0.0, 1.0, 0.0], 1e-5);
}

#[test]
fn transformed_boxes_unite_rotated_mirrored_and_scaled_boxes() {
    let unit = [-1.0, -1.0, -1.0, 1.0, 1.0, 1.0];
    let mut moved = mat4f_identity_arr();
    moved[12] = 10.0;
    moved[5] = -3.0;
    let quarter_turn = [
        0.0, 1.0, 0.0, 0.0, -1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0,
    ];
    let long = [0.0, 0.0, 0.0, 8.0, 1.0, 2.0];
    assert_eq!(
        bounds_transformed_boxes([(moved, unit), (quarter_turn, long)].into_iter()),
        [-1.0, -3.0, -1.0, 11.0, 8.0, 2.0]
    );
    let empty = bounds_transformed_boxes(std::iter::empty());
    assert_eq!(empty[..3], [f64::INFINITY; 3]);
    assert_eq!(empty[3..], [f64::NEG_INFINITY; 3]);
}

#[test]
fn transformed_boxes_keep_nan_regardless_of_order() {
    let identity = mat4f_identity_arr();
    let unit = [-1.0, -1.0, -1.0, 1.0, 1.0, 1.0];
    let mut broken = identity;
    broken[12] = f32::NAN;
    for boxes in [
        [(identity, unit), (broken, unit)],
        [(broken, unit), (identity, unit)],
    ] {
        let bounds = bounds_transformed_boxes(boxes.into_iter());
        assert!(bounds[0].is_nan() && bounds[3].is_nan());
        assert_eq!(bounds[1..3], [-1.0, -1.0]);
        assert_eq!(bounds[4..], [1.0, 1.0]);
    }
}

#[test]
fn skinned_extent_covers_every_joint_and_handles_no_joints_and_nan() {
    let identity = mat4f_identity_arr();
    let mut far = identity;
    far[12] = 5.0;
    far[0] = 2.0;
    let mut inv_bind = identity;
    inv_bind[12] = 1.0;
    let extent = |axis, joints: &[([f32; 16], [f32; 16])]| {
        bounds_skinned_extent(axis, joints.iter().copied(), [1.0, 0.0, 0.0], 0.5)
    };
    let joints = [(identity, identity), (far, inv_bind)];
    assert_eq!(extent([1.0, 0.0, 0.0], &joints), [0.5, 10.0]);
    assert_eq!(extent([0.0, 1.0, 0.0], &joints), [-0.5, 0.5]);
    assert_eq!(
        extent([1.0, 0.0, 0.0], &[]),
        [f64::INFINITY, f64::NEG_INFINITY]
    );
    far[13] = f32::NAN;
    let broken = extent([0.0, 1.0, 0.0], &[(far, identity), (identity, identity)]);
    assert!(broken[0].is_nan() && broken[1].is_nan());
}
