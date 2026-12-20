---
title: Programming 100 (Rookie)
description: Establish a reproducible WPILib project workflow and safely trace one command from input to subsystem.
---

**Prereqs:** None. Complete this path before making competition-robot code changes independently.

**Recommended pace:** 3–5 focused sessions plus a mentor review.

## Outcome

You can set up the project, explain one command flow, run the project in desktop simulation, and submit a small change with enough evidence for another student to reproduce it.

## Required Reading

Complete these technical modules in order:

1. [Module 1: Environment & Libraries](/docs/technical/programming/module-1-environment) — Get WPILib installed and building
2. [Module 2: Command-Based Architecture](/docs/technical/programming/module-2-command-based) — Learn command-based programming patterns
3. [Systemcore Transition for 2027](/docs/technical/programming/systemcore-transition) — Separate archived roboRIO work from the current controller migration

Keep [Driver Station Diagnostics](/docs/technical/programming/driver-station-diagnostics) open while setting up the project. It separates connection, configuration, code, and power faults before students start changing code at random.

## Tasks
- Set up or open the current team project and identify the active branch, target season/controller, team number, WPILib release, Driver Station release, controller image when applicable, and committed vendordeps.
- Trace one driver input through its trigger, command, subsystem requirement, and simulated output.
- Add a safe, reviewable button binding or dashboard/logging change in a branch.
- Run **WPILib: Simulate Robot Code** and show the expected input-to-output behavior.

## Guardrails

- Do not deploy, enable a mechanism, or change a device configuration without the programming lead or mentor's safety direction.
- Keep vendor dependencies and code together in source control; do not fix a build only on one laptop.
- A successful compile is not proof of correct robot behavior. Record what was observed in simulation.

## Sign-off
- A programming lead or mentor observes the simulation, reviews the command flow, and confirms the evidence is attached to the pull request or build journal.

## Best practices
- Keep vendordeps committed; confirm team number in VS Code/DS.
- Test Sim GUI early to verify input/command wiring.

## Common mistakes
- Wrong team number; missing vendordeps; untested bindings.

## Checklist
- Template builds/runs in Sim GUI
- One input → command → subsystem flow explained
- Safe button binding or telemetry change works in sim
- Target controller, vendordeps, team number, WPILib release, and Driver Station release verified
- Change is committed on a reviewable branch

## Evidence to attach
- Sim GUI screenshot
- Pull request or commit showing the small change
- Short note naming the input, command, subsystem, expected result, and observed result
- Vendordeps and WPILib release list

## Self-check and rubric

Explain why command requirements prevent conflicts, how simulation differs from hardware proof, what evidence would expose a wrong team/configuration value, and when deployment requires a lead-controlled safety plan. The reviewer applies [Readiness & Assessment](/docs/training/readiness-and-assessment) to revision control, simulation evidence, bounded behavior, debugging reasoning, and handoff quality.

## Official references

- [WPILib installation guide](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-2/wpilib-setup.html)
- [WPILib command-based programming](https://docs.wpilib.org/en/latest/docs/software/commandbased/index.html)
- [Team 8721 WPILib Foundations](../../technical/programming/wpilib-foundations)
