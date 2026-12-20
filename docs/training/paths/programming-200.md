---
title: Programming 200 (Contributor)
description: Build and test a sensor-driven subsystem and a bounded autonomous routine with usable evidence.
---

**Prereqs:** [Programming 100](/docs/training/paths/programming-100)

**Recommended pace:** One subsystem contribution or autonomous increment, completed with review.

## Outcome

You can make a subsystem-level change, validate sensor units and direction, collect test data, and build an autonomous behavior with an explicit safe end condition.

## Required Reading

Complete these technical modules in order:

1. [Module 3: Controls & Feedback](/docs/technical/programming/module-3-controls) — Measure, tune, and log a mechanism
2. [Module 4: Autonomy & Paths](/docs/technical/programming/module-4-autonomy) — Build a bounded, current-season autonomous routine

Use [Unit Testing Robot Code](/docs/technical/programming/unit-testing) to turn subsystem assumptions and failure cases into repeatable checks before the code reaches the robot.

## Tasks
- Implement or improve a subsystem with a named sensor unit, verified direction, output clamp, and safe stop behavior.
- Run a controlled test and log target, measured value, controller output, battery voltage, and any fault/limit event.
- Build a simple autonomous command or path with a starting pose, timeout/fallback, and simulation result.
- For competition behavior, cite the current game manual or field reference; never import old coordinates or timing as requirements.

## Guardrails

- Tune one variable at a time and keep the robot in a safe state while testing.
- Treat all example gains, path constraints, and field measurements in learning material as fictitious until they are measured on this robot.
- Stop an autonomous command on a timeout or known safe condition; never rely on a mechanism running forever.

## Sign-off
- A programming lead or mentor reviews the subsystem contract, the simulation or controlled test, and the attached log evidence.

## Best practices
- Verify sensor units/phase; clamp outputs; log key signals.
- Build autos with timeouts and test in sim before robot.

## Common mistakes
- Wrong units/phase; no logging; no timeouts.

## Checklist
- Subsystem with sensor + closed-loop command
- Sensor units/direction and output bounds documented
- Auto has a defined start pose and timeout/fallback
- Auto tested in simulation
- Log shows correct signals and a short conclusion

## Evidence to attach
- Code/PR links for subsystem/auto
- Sim logs/plots for closed-loop and auto
- Notes on units, direction, safety limits, and fixes
- Current-season source used for any competition field assumptions

## Official references

- [WPILib advanced controls](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/index.html)
- [WPILib System Identification](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/system-identification/index.html)
- [WPILib path planning](https://docs.wpilib.org/en/latest/docs/software/pathplanning/index.html)

## Self-check and rubric

Explain the sensor's invalid/stale behavior, command interruption behavior, logged expected-versus-observed result, and safe fallback. The reviewer applies [Readiness & Assessment](/docs/training/readiness-and-assessment) to subsystem ownership, deterministic testing, fault handling, evidence, and reviewable integration.
