---
title: Unit Testing Robot Code
description: A student workflow for small, deterministic tests, simulation-backed checks, and reviewable evidence.
---

# Unit Testing Robot Code

Unit tests verify small pieces of robot behavior without requiring a complete robot. They are especially valuable for calculations, state transitions, safety fallbacks, command completion, and simulation-backed subsystem behavior.

## Choose a test boundary

Good first targets include:

- unit conversion, clamping, deadband, interpolation, and geometry helpers;
- “given sensor state, choose output/state” logic;
- command end conditions, timeout behavior, and interruption cleanup;
- subsystem behavior driven through WPILib simulation interfaces;
- regression cases from a real incident.

Avoid tests that merely repeat the implementation or depend on live network services, wall-clock timing, random state, or physical hardware without an explicit integration-test harness.

## Arrange — Act — Assert

Every test should make three things obvious:

1. **Arrange:** construct known inputs and reset shared/simulated state.
2. **Act:** call one behavior or advance a controlled simulation step.
3. **Assert:** compare the observable result with a named expectation.

Name tests after behavior, such as `stopsMotorWhenLimitSwitchOpens`, rather than implementation, such as `testMethod2`.

## Required test cases for a mechanism

| Case | Example evidence |
| --- | --- |
| Nominal | Valid command produces the intended bounded output |
| Boundary | Exact limit/setpoint/deadband does not oscillate or exceed constraints |
| Invalid/missing input | Safe fallback is selected and an error is visible |
| Interrupted command | Outputs stop and resources are released |
| Regression | A previously observed failure no longer reproduces |

## FRC project integration

WPILib robot projects support JUnit 5 for Java and Google Test for C++. Keep tests in the language-appropriate test source set generated/configured by the project. Run the project test task locally and in continuous integration. WPILib also exposes simulation support that can drive simulated inputs and inspect outputs.

Use the current WPILib documentation for exact file layout, Gradle tasks, native dependencies, and simulation APIs; these details can change by release.

## Review gate

- Test fails for the intended reason before the fix when practical.
- Test is deterministic and can run without the competition robot.
- Failure message points to behavior, not just a raw number.
- Shared state is reset so test order does not matter.
- Production code is not weakened only to make the test convenient.
- Pull request includes test command and pass output.
- Hardware/integration testing remains defined where software-only tests cannot prove safety or physical performance.

## Optional structured logging

[AdvantageKit](https://github.com/Mechanical-Advantage/AdvantageKit/tree/b8c8a0be1e20f5ca8defeb5215adf550d8f6d618) is a permissively licensed example of structured logging and replay-oriented robot development. It is an optional reference, not a declared team dependency. Adopt it only through an architecture decision that covers compatibility, training, storage, and competition support.

## Source and license

Adapted for Team 8721 students from WPILib's [Unit Testing documentation](https://github.com/wpilibsuite/wpilib-docs/blob/9322bfe15175725d2200a5cddbb4502d3856c644/source/docs/software/wpilib-tools/robot-simulation/unit-testing.rst), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: mechanism case matrix, deterministic-test rules, CI evidence, and hardware-verification boundary.
