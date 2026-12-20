---
title: Module 5 - Vision & Integration
---

Objective: use vision to improve targeting or pose.

> **Source and license.** Adapted from the [WPILib documentation source](https://github.com/wpilibsuite/wpilib-docs), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Team 8721 added camera-test evidence and current-season safeguards.

## Student outcome

Measure a camera transform, expose target health to a driver, and prove the robot remains safe when a target disappears.

Prereqs: Command-based project; optional odometry.

Steps
 - Configure Limelight/PhotonVision pipeline; read targets and latency.
 - Integrate into aiming or pose estimation; add no-target fallback.
 - Test with recorded targets or in sim where possible.
 - Calibrate camera pose on the robot; account for pipeline latency.
 - Add LED and pipeline control from code; log target validity for driver feedback.

Deliverables
 - Vision-assisted aim or pose update in sim or on-bot.
 - Checklist: target acquisition speed, accuracy at range, and fallback behavior.

Resources
 - [Official WPILib documentation](https://docs.wpilib.org/en/latest/)
 - [Limelight documentation](https://docs.limelightvision.io)
 - [Limelight documentation](https://docs.limelightvision.io/)

## Current-season boundary

Use the current field's supported target layout and a transform measured on the actual robot. Do not reuse old tag IDs, field origins, offsets, or camera calibration values.

Instructions (numbered)
1. Mount and calibrate camera pose; set pipeline for target type; measure latency.
2. Read targets/latency in code; add LED/pipeline control.
3. Integrate into aiming or pose; add no-target fallback and validity checks.
4. Test with recorded targets or sim; log acquisition time/accuracy.
5. Verify performance at different ranges/angles; tune pipeline as needed.

Example
- Limelight pipeline tuned for AprilTags; target valid → turn to aim; if no target, revert to gyro-only drive.

Best practices
- Calibrate pose carefully; wrong offsets ruin results.
- Log target validity and latency; surface to driver/dashboard.
- Provide fallback to avoid dead behavior when targets drop.

Common mistakes
- Ignoring latency; misaligned camera pose.
- Overexposing/undertuning pipeline → false/no targets.
- No fallback when target lost.

Spec notes / data to log
- Camera pose offsets; pipeline settings; latency values.
- Data: target validity, latency, pose/aim outputs, fallback triggers.

Checklist
- Camera pose calibrated
- Pipeline configured/tuned
- Latency read and compensated
- Fallback behavior implemented
- Tests logged (range/angle)

Recommended tools
- Limelight/PhotonVision UI, calibration target, logging/dashboard tools.

Sample log (template)
- Date:
- Pipeline settings:
- Tests (range/angle):
- Accuracy/latency results:
- Changes planned:

Photos/diagrams
![Camera geometry and validity gate for robot vision](/img/learning/vision-camera-geometry.svg)

The evidence package should add the actual calibration result, measured robot-to-camera transform, target overlay, timestamp/latency observation, and fallback test.

## Numeric Example

All values below are fictitious demonstration data, **not** a robot configuration. Measure the installed camera, pipeline latency, and robot-to-camera transform before enabling a mechanism or autonomous behavior.

Example camera configuration:

- Horizontal FOV: 60°
- Resolution: 1280 × 720
- Measured pipeline latency: 35–45 ms
- Target distance range: 1.0–6.0 m
- Pose offset from robot center:
  - X offset: +0.20 m (forward)
  - Y offset: +0.10 m (to the left)
  - Z offset: +0.40 m (above floor)

Example target reading:
- Detected target:
  - Distance: 3.2 m
  - Horizontal offset: -6°
  - Vertical offset: +4°
- Robot pose correction applied using vision every 0.1 s (10 Hz)

## Data to Log

For vision-based alignment and pose correction, log:

- Timestamp
- Raw camera latency (ms)
- Target detected (yes/no)
- Target distance (m)
- Horizontal/vertical offset (deg)
- Vision-estimated robot pose (x, y, heading)
- Fused robot pose (after sensor fusion)
- Confidence score / ambiguity if available

Purpose:
- Verify that latency is stable
- Confirm pose corrections are reasonable (no wild jumps)
- Debug cases where autonomous misses or drifts off-target

## Decision diagram

![Vision measurements pass freshness, quality, field-boundary, and motion checks before fusion. Rejected measurements use a logged, odometry-only fallback.](/img/learning/vision-input-gate.svg)

[Open the full-size vision input gate](/img/learning/vision-input-gate.svg).

The checks are a reasoning sequence, not universal numeric thresholds. Choose limits from the current camera calibration, field layout, robot motion limits, and measured latency; then log every rejection reason.
