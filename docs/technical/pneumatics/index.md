---
title: Pneumatics Mission Manual
description: A two-module learning path for safe system reasoning, component identification, leak testing, and controls verification.
---

# Pneumatics Mission Manual

Pneumatics can produce simple linear motion, but leaks, stored energy, routing errors, and stale hardware knowledge can make a system unreliable or unsafe. This path teaches system reasoning and verification without replacing the current FIRST manual, inspection checklist, or manufacturer instructions.

## Learning path

1. [System & Safety](./module-1-system-and-safety) — trace energy flow, identify components, and establish safe state.
2. [Leak Test & Controls](./module-2-leak-test-and-controls) — build a test record, isolate leaks, verify commands, and release a mechanism.

## Exit evidence

- An annotated system diagram showing energy flow and safe vent/isolation points.
- A bill of materials checked against current legal-component and manufacturer sources.
- A repeatable leak-test record with initial/final pressure, elapsed time, state, and corrective action.
- A controls test proving intended motion, default state, disable behavior, and fault response.

## Authority rule

Use the current FIRST game manual and inspection materials for legality, limits, required components, and inspection. Use manufacturer documentation for ratings, ports, wiring, assembly, and maintenance. Historical examples are concepts only.

## Source and license

Adapted for Team 8721 students from the [WPILib pneumatics documentation](https://github.com/wpilibsuite/wpilib-docs/tree/9322bfe15175725d2200a5cddbb4502d3856c644/source/docs/software/hardware-apis/pneumatics), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and informed by [FRC 1257 Robotics Training](https://github.com/FRC1257/robotics-training/blob/53ceaf61aeb80be597791c99bb50a3b123e8c71b/docs/frc/1-Basics/3-Pneumatics.md), licensed under the MIT License. Changes: hardware-neutral vocabulary, current-rule verification gates, team evidence requirements, and safety-focused practice.
