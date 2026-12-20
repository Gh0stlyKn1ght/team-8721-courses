---
title: Driver Station Diagnostics
description: A repeatable workflow for preserving and interpreting Driver Station logs before changing the robot.
---

# Driver Station Diagnostics

Driver Station logs turn “the robot stopped” into a time-aligned investigation. Preserve the evidence before rebooting, redeploying, changing wiring, or editing code.

For 2027 work, record the Systemcore hardware revision, controller image, WPILib release, and Driver Station release with the log. Do not assume a 2026 roboRIO label, metric, path, or recovery procedure has the same meaning on Systemcore; use the current [Systemcore transition guide](./systemcore-transition) and WPILib documentation.

## Evidence first

On the Driver Station computer, WPILib stores logs in `C:\Users\Public\Documents\FRC\Log Files`. Copy the relevant files into the team's approved evidence location and record:

- event, match/test name, date, and approximate incident time;
- Driver Station computer identity and software version;
- robot software commit/release, target controller, controller image, and hardware configuration;
- operator description: command, observed response, duration, and recovery;
- whether the Field Management System was connected.

## Triage sequence

1. Open the log in the Driver Station Log Viewer.
2. Locate the reported time and mark robot mode transitions and the event timeline.
3. Review battery voltage, robot-controller CPU/health, lost packets, and trip time together—not as isolated screenshots.
4. Correlate warnings/errors and any reboot, disconnect, or brownout indication with the signals.
5. Compare the same time range with robot logs, controller telemetry, camera/vision logs, and field notes when available.
6. Write a hypothesis that predicts another observable fact.
7. Run the smallest safe test that can confirm or reject that hypothesis.

## Pattern guide

| Observation | Investigate next | Do not conclude yet |
| --- | --- | --- |
| Voltage drops near the incident | Battery condition, connectors, current demand, binding/stall, power distribution | That software is innocent or that one battery is the only cause |
| Packet loss/trip time rises | Radio path, Ethernet, interference, field connection, controller/network health | That the radio alone failed |
| Robot-controller CPU is saturated | Loop timing, blocking calls, logging load, vision/network processing | That high CPU is the root cause without a time correlation |
| Reboot/brownout event | Power path, current event, connector retention, logs immediately before reset | That replacing the controller will fix it |
| No matching event | Wrong time/log/computer, incomplete logging, mechanism-only fault, operator report accuracy | That “nothing happened” |

## Incident note

Use this compact structure:

- **Observed:** timestamped facts from logs and people.
- **Changed:** configuration or environment differences from the last known-good run.
- **Hypothesis:** one falsifiable explanation.
- **Test:** safe input, expected observation, actual result.
- **Decision:** fixed, mitigated, monitoring, or unresolved; owner and next action.

Use the [Incident Report](/docs/templates/incident-report) when the issue affects safety, match readiness, or recurring reliability.

## Release gate

- Original log preserved.
- Time range and software/configuration identified.
- At least one signal corroborates the operator report.
- Root-cause claim is supported by a test or remains labeled a hypothesis.
- Corrective action was retested under the relevant load/condition.
- Known-good rollback remains available.

## Source and license

Adapted for Team 8721 students from WPILib's [Driver Station Log Viewer documentation](https://github.com/wpilibsuite/wpilib-docs/blob/9322bfe15175725d2200a5cddbb4502d3856c644/source/docs/software/driverstation/driver-station-log-viewer.rst) and [brownout documentation](https://github.com/wpilibsuite/wpilib-docs/blob/9322bfe15175725d2200a5cddbb4502d3856c644/source/docs/software/systemcore-info/roborio-brownouts.rst), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The 2027 controller boundary also references the current [Systemcore Introduction](https://docs.wpilib.org/en/2027/docs/software/systemcore-info/systemcore-introduction.html). Changes: evidence-preservation gate, controller-neutral triage, hypothesis workflow, privacy boundary, and team incident record.
