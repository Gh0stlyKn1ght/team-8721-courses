---
title: Module 6 — Simulation, Logging, & QA
---

Objective: validate before field time.

> **Source and license.** Adapted from the [WPILib documentation source](https://github.com/wpilibsuite/wpilib-docs), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Team 8721 added the pre-field evidence standard.

## Student outcome

Run a repeatable simulation and produce a short log-based test report before asking for scarce robot or field time.

Prereqs: Command-based project with subsystems.

Steps
 - Use Sim GUI to test joystick → motor behavior; verify autonomous commands run.
 - Add logging for key signals (voltage, current, encoder/gyro, setpoints).
 - Create a pre-field checklist (sim pass, logging enabled, controls verified).
 - Simulate brownouts/battery sag; confirm graceful degradation.
 - Validate NetworkTables keys for dashboards and note expected units.

Deliverables
 - Completed pre-field validation checklist with logs demonstrating expected behavior.
 - Saved log traces for a typical teleop cycle and one auto run.

Resources
 - [Official WPILib simulation introduction](https://docs.wpilib.org/en/latest/docs/software/wpilib-tools/robot-simulation/introduction.html)
 - [Official NetworkTables source](https://github.com/wpilibsuite/allwpilib/tree/main/ntcore)

Instructions (numbered)
1. Use the WPILib **Simulate Robot Code** command and Sim GUI; verify joystick → motor behavior and run autos in sim.
2. Enable logging for key signals (voltage, current, encoders/gyro, setpoints).
3. Simulate brownouts/battery sag; ensure safe behavior and logging.
4. Verify NetworkTables keys/units for dashboards; document expected ranges.
5. Create and complete pre-field checklist; save log traces (teleop + auto).

Example
- Sim shows drive responds to Xbox inputs; auto runs sequence; log files saved with voltage/current and pose; brownout sim reduces drive output gracefully.

Best practices
- Test autos in sim before field; catch null bindings.
- Keep logs versioned; compare across runs.
- Document NT keys and units for dashboard consistency.

Common mistakes
- No logging; hard to debug later.
- Missing NT keys/units → broken dashboards.
- Skipping brownout simulation.

Spec notes / data to log
- Signals: joystick inputs, drivetrain outputs, encoder/gyro, voltage/current, setpoints.
- Logs: save teleop + auto traces; note battery/brownout simulation settings.
- NT: key names and units documented for dashboards.

Checklist
- Sim GUI teleop tested
- Autos tested in sim
- Logging enabled and verified
- Brownout/battery sag tested
- NT keys/units documented
- Logs saved (teleop + auto)

Recommended tools
- Sim GUI, logging library (AdvantageKit/WPILib), NT client/dashboard, battery sim settings.

Sample log (template)
- Date:
- Tests run:
- Issues found:
- Logs saved at:
- Next steps:

Photos/diagrams
- Use an actual Sim GUI screenshot and log plot as evidence for a specific change; do not substitute a generic image.

![Simulation evidence starts with an expected result, runs normal and fault cases, records timestamped signals, compares the result, and labels any hardware-only checks still pending.](/img/learning/simulation-evidence-loop.svg)

[Open the full-size simulation evidence loop](/img/learning/simulation-evidence-loop.svg).
