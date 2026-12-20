---
title: Systemcore Transition for 2027
description: What Team 8721 must verify, inventory, test, and document as FRC moves from roboRIO to Systemcore for the 2026-2027 season.
---

# Systemcore Transition for 2027

FIRST has announced that FIRST Robotics Competition teams will start using the **Systemcore** controller in the **2026-2027 season**. WPILib describes the move from roboRIO to Systemcore as the largest FRC control-system change since the cRIO transition.

This page is a readiness plan, not proof that Team 8721 owns production hardware, has completed a migration, or has approval to use prerelease software on a competition robot.

> **Checked October 2, 2026.** WPILib 2027 remains prerelease: the [WPILib release page](https://github.com/wpilibsuite/allwpilib/releases) lists Alpha 7, and [Limelight's Systemcore OS releases](https://github.com/LimelightVision/systemcore-os-public/releases) list separate Alpha 15 and Beta 15 images. Check the live release notes and compatibility table before testing. For competition use, follow the current game manual, Team Updates, inspection rules, and manufacturer instructions.

## What is confirmed

- FRC begins its Systemcore transition in the 2026-2027 season.
- Systemcore replaces the roboRIO as the primary robot controller in the 2027 WPILib stack.
- The controller includes multiple CAN connections, reconfigurable SmartIO, I2C, USB, Ethernet, a display, and an onboard IMU.
- Existing 2026 robot projects must be imported after installing WPILib 2027 because the toolchain and APIs have breaking changes.
- Current alpha software is not compatible with roboRIO. Keep 2026 and 2027 projects, installers, dependencies, and evidence clearly separated.

## What is not yet safe to assume

- Do not assume an alpha connector layout, image version, IP address, port mapping, or vendor-library version will be the final competition configuration.
- Do not assume every 2026 sensor, motor controller, coprocessor workflow, dashboard, or vendordep is 2027-compatible.
- Do not purchase replacement hardware from this page alone. Wait for official kit, ordering, legality, and inspection information.
- Do not treat another team's alpha result as Team 8721 hardware evidence.
- Do not silently port archived 2026 examples. Preserve them as historical material and create a reviewed 2027 branch.

## Team 8721 migration lanes

| Lane | Purpose | Required boundary |
| --- | --- | --- |
| 2026 archive | Preserve known roboRIO code, logs, wiring records, and lessons | No 2027 API edits presented as corrections to historical code |
| 2027 migration | Inventory compatibility and port the current robot architecture | Separate branch, exact WPILib/controller image versions, and simulation evidence |
| Hardware validation | Prove power, networking, I/O, CAN, deployment, and recovery behavior | Adult-approved test plan, current wiring sources, safe state, and measured results |
| Competition release | Produce the event-ready configuration | Current manual, Team Updates, inspection requirements, and lead review |

## Software inventory

Create a table for the current robot project before changing code:

| Item | 2026 value | 2027 source/version | Status | Evidence |
| --- | --- | --- | --- | --- |
| WPILib language and project type |  |  | Not checked |  |
| Driver Station |  |  | Not checked |  |
| REVLib / CTRE / other vendordeps |  |  | Not checked |  |
| PathPlanner / Choreo |  |  | Not checked |  |
| PhotonVision / PhotonLib |  |  | Not checked |  |
| Dashboard and logging tools |  |  | Not checked |  |
| NetworkTables clients |  |  | Not checked |  |
| Custom native libraries or scripts |  |  | Not checked |  |

Record **compatible**, **blocked**, **replacement required**, or **not checked** only after consulting the current compatibility source. A package appearing in an installer is not proof that the team's code builds or behaves correctly.

## Code review hotspots

The current WPILib 2027 changelog identifies breaking areas that deserve an explicit search and review:

- project import and GradleRIO changes;
- Java package and C++ namespace movement;
- controller-specific hardware APIs and multiple CAN buses;
- SmartIO and onboard IMU usage;
- removal of NetworkTables v3 support;
- dashboard, telemetry, chooser, and tunable APIs;
- Driver Station state and robot-mode APIs;
- constants, units, and renamed methods;
- vendor-library compatibility.

Do not perform a blind find-and-replace. For each change, link the current migration note or API reference, make one bounded edit, build, simulate, and record the result.

## Electrical and network inventory

Before CAD or wiring release, record:

- controller hardware revision and official specification revision;
- approved power connection and protection path;
- controller, radio, power-distribution, coprocessor, and service-access locations;
- every CAN bus and the devices assigned to it;
- each SmartIO/I2C/USB/Ethernet connection and its purpose;
- connector family, keyed orientation, retention method, and spare requirement;
- team number, hostnames, addressing, and recovery connection;
- safe imaging, configuration, rollback, and log-recovery procedure.

The existing electrical diagram is conceptual. It is not a Systemcore wiring diagram.

## Minimum evidence before calling the migration ready

- ☐ Official 2027 sources and their access dates are recorded.
- ☐ The 2026 project remains reproducible from its archived branch/tag.
- ☐ A separate 2027 project imports and builds with recorded versions.
- ☐ Every vendordep has a confirmed compatible version or a documented blocker.
- ☐ Simulation covers inputs, commands, subsystem ownership, autonomous selection, and safe stops.
- ☐ Controller imaging/configuration and deployment are demonstrated on team hardware under supervision.
- ☐ Power, network, CAN, I/O, coprocessor, and reboot behavior are tested and logged.
- ☐ Driver Station and robot logs can be preserved and correlated.
- ☐ A known-good rollback or recovery path has been rehearsed.
- ☐ Final competition legality is checked against the current manual and Team Updates.

## Official and maintained references

- [Team 8721 Systemcore 2027 Research Brief](/docs/reference/systemcore-2027-research) — dated evidence, risks, compatibility snapshot, and source trail.
- [Limelight Systemcore OS releases](https://github.com/LimelightVision/systemcore-os-public/releases) — separate Alpha/Beta builds; verify the exact controller revision and matching WPILib requirement.
- [FIRST Control System Update — FIRST Tech Challenge Edition](https://community.firstinspires.org/control-system-update-first-tech-challenge-edition) — includes FIRST's FRC 2026-2027 transition statement.
- [FIRST 2027 Event & Robot Rule Preview — Part 1](https://community.firstinspires.org/2026-event-robot-rule-preview-for-2027-season-part-1) — planning preview only; the final manual and Team Updates control.
- [WPILib: Systemcore Introduction](https://docs.wpilib.org/en/2027/docs/software/systemcore-info/systemcore-introduction.html)
- [WPILib: New for 2027](https://docs.wpilib.org/en/2027/docs/yearly-overview/yearly-changelog.html)
- [WPILib: 2027 Known Issues](https://docs.wpilib.org/en/2027/docs/yearly-overview/known-issues.html)
- [Systemcore Testing repository](https://github.com/wpilibsuite/SystemcoreTesting) — moving alpha/beta instructions and compatibility tables; reference only and verify the current revision.

## Update rule

Review this page after every WPILib beta/stable release, FIRST control-system announcement, 2027 Team Update affecting the control system, or material vendor-compatibility change. Date the evidence; do not erase earlier results that explain a decision.
