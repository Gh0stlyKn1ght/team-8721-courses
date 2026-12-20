---
title: Programming 300 (Lead)
description: Integrate vision or advanced controls, prove safe degradation, and lead a reproducible pre-field validation.
---

**Prereqs:** [Programming 200](/docs/training/paths/programming-200)

## Outcome

You can own an integration boundary, make unknown or degraded inputs safe, and give the drive team a concise pre-field test record they can trust.

## Required reading

1. [Module 5: Vision & Integration](/docs/technical/programming/module-5-vision)
2. [Module 6: Simulation, Logging, & QA](/docs/technical/programming/module-6-simulation)
3. [PhotonVision on Orange Pi 5](/docs/technical/programming/photonvision-orange-pi-setup) when the project uses a PhotonVision coprocessor.

Pair the pre-field checklist with [Driver Station Diagnostics](/docs/technical/programming/driver-station-diagnostics) and [Unit Testing Robot Code](/docs/technical/programming/unit-testing) so another student can reproduce both the test and the recovery path.

## Tasks
- Add a vision or advanced-control feature with measured configuration values, data logging, and an explicit fallback for missing or invalid inputs.
- Document the interface: inputs, units, timestamps/latency where relevant, outputs, ownership, safe state, and dashboard/log keys.
- Produce and run a pre-field checklist that includes simulation, controls, autonomous selection, dashboard signals, and a safe recovery behavior.
- Pair with a 100 or 200 student for one review or test session; technical ownership includes making the work understandable to the next programmer.

## Guardrails

- Do not enable a vision-derived or closed-loop action without a known safe fallback when data is missing, stale, or implausible.
- Use the current season's field layout and measured robot-to-camera transform. Legacy tag IDs, offsets, and calibration data are not valid defaults.
- Separate simulation evidence from on-robot evidence; label hardware-only checks honestly.

## Sign-off
- A programming lead or mentor reviews the integration contract, evidence from the test run, and the pre-field checklist before the feature is treated as field-ready.

## Best practices
- Integrate vision with fallbacks; log validity/latency; document NT keys/units.
- Run full pre-field checklist; simulate brownouts/battery sag.

## Common mistakes
- No fallback on target loss; missing NT keys; skipping sim validation.

## Checklist
- Vision/advanced control integrated and logged
- Missing/stale input fallback tested
- Units, timestamps/latency, and dashboard keys documented
- Pre-field checklist completed with simulation validation
- Another student can repeat the stated test

## Evidence to attach
- Code/PR links for vision/advanced control
- Logs showing validity/latency or closed-loop behavior and pre-field simulation results
- Interface note covering NetworkTables/log keys and units
- Pre-field checklist, result, and any unresolved hardware-only verification

## Official references

- [WPILib simulation introduction](https://docs.wpilib.org/en/latest/docs/software/wpilib-tools/robot-simulation/introduction.html)
- [PhotonVision documentation](https://docs.photonvision.org/en/latest/)
- [Team 8721 programming curriculum](../../technical/programming/curriculum)

## Self-check and rubric

Explain the system's confidence/validity gate, field and alliance assumptions, degraded behavior, operator feedback, rollback trigger, and post-deploy verification. The reviewer applies [Readiness & Assessment](/docs/training/readiness-and-assessment) to architecture, cross-discipline interfaces, safety, observability, fallback quality, and mentoring.
