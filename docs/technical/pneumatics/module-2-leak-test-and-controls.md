---
title: Module 2 — Leak Test & Controls
description: Measure leakage, isolate faults, verify valve commands and disable behavior, and release a mechanism with evidence.
---

# Module 2 — Leak Test & Controls

## Outcome

A student can run a controlled leak and function test, distinguish an air-path fault from a command fault, and produce evidence another student can repeat.

## Test record

Record these fields for every run:

| Field | Required evidence |
| --- | --- |
| Robot/configuration | Name, revision, and diagram/BOM link |
| Date and operators | Student tester and supervising mentor |
| Starting state | Battery voltage, initial pressures, mechanism position, enabled/disabled state |
| Isolation state | Which branches/actuators were connected or isolated |
| Time window | Start, end, and elapsed time |
| Final state | Final pressures and mechanism position |
| Observation | Sound, fitting location, command, event/log timestamp, unexpected motion |
| Decision | Pass/fail threshold from the approved test plan; repair and retest required |

Do not invent a universal pressure-drop threshold. Set it in the test plan based on current rules, component documentation, team reliability needs, and an approved test duration.

## Leak-isolation sequence

1. Inspect tubing cuts, bend radius, fitting engagement, thread treatment, abrasion, and actuator damage with the system safe.
2. Pressurize only through the approved procedure and clear the motion envelope.
3. Observe gauges and listen before cycling a mechanism.
4. Divide the system into documented sections using approved isolation methods.
5. Use manufacturer-approved leak-detection methods; never use a flammable substance.
6. Depressurize before reseating, cutting, tightening, or replacing anything.
7. Repeat the exact time-window test and retain before/after results.

## Controls verification matrix

| Condition | Expected result | Evidence |
| --- | --- | --- |
| Robot disabled | No commanded actuator motion | Observation plus Driver Station event timestamp |
| Command inactive | Mechanism holds or returns to the documented safe/default state | Code/config reference and observation |
| Command active | Correct valve state and intended motion within limits | Observation and log/signal evidence |
| Command released/interrupted | Output stops or returns according to the documented design | Observation and log/signal evidence |
| Sensor missing/invalid | Defined safe fallback; no uncontrolled repeated actuation | Fault-injection test |
| Pressure unavailable | Driver/operator receives the documented indication; software does not hide the fault | Dashboard/log evidence |

## Release gate

- No visible damage, abrasion, loose tubing, or unsupported motion hazard.
- Leak result meets the approved test-plan threshold.
- Commands, default state, disable behavior, and fault response pass.
- Pressure and motion envelopes are labeled where needed.
- Current inspection requirements are checked after configuration changes.
- Test record is linked from the subsystem log.

## Source and license

Adapted for Team 8721 students from the [WPILib pneumatics documentation](https://github.com/wpilibsuite/wpilib-docs/tree/9322bfe15175725d2200a5cddbb4502d3856c644/source/docs/software/hardware-apis/pneumatics), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and informed by [FRC 1257 Robotics Training](https://github.com/FRC1257/robotics-training/blob/53ceaf61aeb80be597791c99bb50a3b123e8c71b/docs/frc/1-Basics/3-Pneumatics.md), licensed under the MIT License. Changes: measurable leak-test record, controls matrix, and release gate.
