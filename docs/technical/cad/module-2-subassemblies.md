---
title: Module 2 — Parts & Subassemblies
---

> **Learning-source boundary — source links reviewed October 2, 2026.** Use the maintained sources for general CAD instruction. This page is a team practice and evidence outline, not current rules, universal values, manufacturer instructions, or proof that the work was completed.

## Learn from maintained sources

- [Onshape for FIRST Robotics](https://www.onshape.com/en/education/first-robotics) — maintained platform training and FIRST access information.
- [FRCDesign learning course](https://www.frcdesign.org/learning-course/) — free FRC-focused CAD and design instruction.

Objective: build accurate models quickly and check motion/clearance.

Prereqs: Workspace with MKCAD and templates.

Steps
 - Import COTS from MKCAD; model custom parts with correct mass/material.
 - Constrain motion; check clearances and interferences through full travel.
 - Add simplified versions for performance if needed.
 - Add mates to reflect real constraints (slots, bearings) and check for over-constraints.
 - Run exploded views and section views to confirm stackups and fastener access.

Deliverables
 - Subsystem assembly with motion verified and no interferences.
 - List of critical dimensions and datum references for drawings.

Resources
 - [Onshape Learning Center](https://learn.onshape.com/)

Instructions (numbered)
1. Import COTS from MKCAD; model custom parts with correct materials/mass.
2. Apply mates to reflect real constraints; avoid over-constraining.
3. Check motion through full travel; run interference/clearance checks.
4. Create exploded/section views to verify stackups and fastener access.
5. Make simplified configs if performance lags.
6. Capture critical dimensions and datums for drawings.

Example
- Intake assembly: MKCAD rollers, custom plates with correct material; mate limits set; section view confirms bearing stack; simplified config without threads for performance.

Best practices
- Use mate limits to reflect real travel; avoid unnecessary detail in early stages.
- Check tool access for fasteners in CAD, not in the pit.
- Keep simplified versions for large assemblies.

Common mistakes
- Over-constraining mates → rebuild errors.
- Missing clearances/interferences until late.
- No tool access; ignoring thread engagement.

Checklist
- COTS imported; materials set
- Mates applied and not over-constrained
- Motion and interference checked
- Exploded/section views reviewed
- Simplified config (if needed)
- Critical dims/datums captured

Recommended tools
- Onshape Interference/Measure, exploded views, section views, mate limit settings.

Sample log (template)
- Date:
- Assembly changes:
- Checks run:
- Issues/fixes:

Photos/diagrams
![CAD release workflow emphasizing assembly and interface checks](/img/learning/cad-release-workflow.svg)

Add actual exploded and section views to the student's evidence package when needed to prove assembly order, hidden interfaces, fastener access, and motion clearance.
