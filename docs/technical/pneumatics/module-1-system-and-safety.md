---
title: Module 1 — System & Safety
description: Trace pneumatic energy, identify component functions, check compatibility, and demonstrate a safe work state.
---

# Module 1 — System & Safety

## Outcome

Given the actual robot system and its current documentation, a student can explain how air becomes controlled motion and can place the system in the approved safe state before work.

## Energy-flow model

Trace the real system in this order and label the actual parts used:

`electrical supply → compressor/control → storage → regulation → valve/solenoid → actuator → exhaust`

The exact legal arrangement, pressure limits, gauges, relief devices, tubing, fittings, and control hardware are season-dependent. Confirm them in the current FIRST manual, inspection checklist, and manufacturer documentation.

## Component reasoning

| Component | Question the student must answer |
| --- | --- |
| Compressor and control | What starts/stops compression, and what fault state is expected? |
| Storage | Where can energy remain after robot power is removed? |
| Regulator and gauges | Which side is being measured, and how is the working pressure set? |
| Valve/solenoid | What do each port and commanded state do? What happens with no command? |
| Cylinder/actuator | Which motion and force direction result? What can pinch, strike, or eject? |
| Tubing/fittings | Are material, size, bend radius, retention, and pressure rating compatible? |
| Vent/release point | How is stored energy removed and absence of pressure verified? |

## Safe-state demonstration

Use the team/school lockout or energy-control procedure. At minimum, the student must be able to:

1. tell affected people that the system will be made safe;
2. disable and remove electrical energy through the approved process;
3. prevent mechanisms from falling or moving under gravity/springs;
4. release stored pneumatic energy using the approved device;
5. confirm gauges indicate the expected safe condition and test that motion is no longer available;
6. keep control of re-energization until tools, hands, and people are clear.

If the actual procedure is missing, stop and ask the safety/technical owner. Do not invent a live-robot procedure from this page.

## Practice task

Create an annotated diagram from the actual robot or training board. Include component names, manufacturer/model, flow direction, electrical connections, pressure zones, pinch hazards, support points, and the safe vent/isolation point.

## Verification

- Every component is identified from a label, datasheet, or controlled bill of materials.
- Ratings and ports match the manufacturer documentation.
- Current-season legality is checked separately from functional compatibility.
- A mentor observes the safe-state demonstration.
- The diagram is dated and linked to the robot/configuration it represents.

## Source and license

Adapted for Team 8721 students from the [WPILib pneumatics documentation](https://github.com/wpilibsuite/wpilib-docs/tree/9322bfe15175725d2200a5cddbb4502d3856c644/source/docs/software/hardware-apis/pneumatics), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and informed by [FRC 1257 Robotics Training](https://github.com/FRC1257/robotics-training/blob/53ceaf61aeb80be597791c99bb50a3b123e8c71b/docs/frc/1-Basics/3-Pneumatics.md), licensed under the MIT License. Changes: hardware-neutral system map, current-authority checks, and team safety evidence.
