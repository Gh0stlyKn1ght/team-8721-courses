---
title: Command-Based Foundations
description: Use official WPILib documentation to trace one robot action through triggers, commands, subsystems, and hardware input-output.
---

# Command-based foundations

Your controller button does not talk straight to a motor. The signal moves through several layers. Your job is to trace one action and explain who controls the hardware at each step.

![WPILib subsystems and commands diagram](/img/upstream/wpilib/subsystems-and-commands.svg)

*Diagram from the WPILib documentation project, licensed under CC BY 4.0. The upstream page controls if the framework changes.*

## Read the maintained explanation

Open these pages in order:

1. [What is command-based programming?](https://docs.wpilib.org/en/latest/docs/software/commandbased/what-is-command-based.html)
2. [Subsystems](https://docs.wpilib.org/en/latest/docs/software/commandbased/subsystems.html)
3. [Commands](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands.html)
4. [Binding commands to triggers](https://docs.wpilib.org/en/latest/docs/software/commandbased/binding-commands-to-triggers.html)
5. [The command scheduler](https://docs.wpilib.org/en/latest/docs/software/commandbased/command-scheduler.html)

For an action that should run only while a trigger is held, pair its start and safe stop behavior in one command:

```java
new StartEndCommand(intake::run, intake::stop, intake)
```

Confirm the current WPILib binding syntax in the maintained documentation. Avoid starting a motor with a one-time `InstantCommand` when the release action must stop it.

## Student task

Choose one real or simulated action, such as holding a button to run an intake.

Trace this path:

**driver input → trigger or binding → command → subsystem requirement → IO call → sensor or log evidence**

Then answer:

- What subsystem owns the hardware?
- What happens when the button is released?
- What other command could interrupt it?
- What evidence proves the motor or simulated output stopped safely?

## Proof required

Submit a marked-up flow, the relevant file names, the simulation result, and one screenshot or log. A successful compile is not enough.

> **Source and license:** The teaching authority and diagram are from the [WPILib documentation source](https://github.com/wpilibsuite/wpilib-docs) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Team 8721 added the practice and evidence prompts.
