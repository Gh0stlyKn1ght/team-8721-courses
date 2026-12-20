---
title: Module 3 — System Architecture
---

> **Learning-source boundary — source links reviewed October 2, 2026.** Use the maintained sources for general design instruction. This page is a team practice and evidence outline, not current rules, universal values, manufacturer instructions, or proof that the work was completed.

## Learn from maintained sources

- [FIRST season materials](https://www.firstinspires.org/resources/library/frc/season-materials) — current game manual, Team Updates, and official field resources.
- [FRCDesign design handbook](https://www.frcdesign.org/design-handbook/) — free FRC-focused design reference.

Objective: define how subsystems fit and interact.

Prereqs: Concept shortlist.

Steps
 - Build block diagrams: intake → indexer → shooter; climb; drivetrain; electronics.
 - Define envelopes, keepouts, mounting faces, loads, and power needs.
 - Set interface specs: mass budget, torque, speed, stroke, connector types.
 - Allocate wiring/pneumatic channels and service loops; confirm controller count and breaker sizing assumptions.

Deliverables
 - Interface document with envelopes, mounting keepouts, mass/power budgets.
 - Packaging sketch that shows subsystem positions.
 - Preliminary wiring/pneumatic routing overlay.

Instructions (numbered)
1. Draft system block diagram (all subsystems, data/power paths).
2. Define envelopes/keepouts for each subsystem; note mounts and shared structure.
3. Allocate power (current draws, breakers) and data (CAN IDs, sensors); plan pneumatics paths if used.
4. Assign mass budgets and torque/speed targets per subsystem based on requirements.
5. Create a packaging sketch with rough placement and access/service paths.

Evidence prompt
- Populate the architecture record only from the released team concept, current component data, current rules, and measured or calculated budgets. Mark every estimate and unresolved assumption.

Best practices
- Reserve service loops and access paths early.
- Align electrical and pneumatic routing with mechanical mounts.
- Tie every interface spec back to requirements (speed, reach, cycle time).

Common mistakes
- Overstuffing the frame; ignoring access for maintenance.
- Underestimating total current draw and breaker allocation.
- No plan for wire/pneumatic routing until late.

Checklist
- Block diagram with power/data flows
- Envelopes/keepouts defined
- Power/breaker and CAN ID plan
- Mass/torque/speed targets per subsystem
- Packaging sketch with service paths

Recommended tools
- Diagramming tool (Excalidraw/draw.io), spreadsheet for power/mass budgets, vendor data sheets for current draw.

Sample log (template)
- Date:
- Changes to interfaces:
- Power/data updates:
- Risks identified:
- Decisions:

Photos/diagrams

![Example robot architecture showing controller, operator controls, power, drivetrain, mechanism, and shared packaging constraints](/img/learning/robot-system-architecture.svg)

[Open the full-size system-architecture diagram](/img/learning/robot-system-architecture.svg).

This diagram shows interface categories, not a required robot layout. Replace each box with the chosen season subsystem and record its power, data, structure, envelope, and service-access contract.

Resources
- [FRCDesign learning course](https://www.frcdesign.org/learning-course/)
