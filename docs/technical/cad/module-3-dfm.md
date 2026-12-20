---
title: Module 3 — Design for Manufacture
---

> **Learning-source boundary — source links reviewed October 2, 2026.** Use the maintained sources for general CAD instruction. This page is a team practice and evidence outline, not current rules, universal values, manufacturer instructions, or proof that the work was completed.

## Learn from maintained sources

- [Onshape for FIRST Robotics](https://www.onshape.com/en/education/first-robotics) — maintained platform training and FIRST access information.
- [FRCDesign learning course](https://www.frcdesign.org/learning-course/) — free FRC-focused CAD and design instruction.

Objective: release parts ready for fabrication.

Prereqs: Subassembly models complete.

Steps
 - Apply correct hole sizes/tolerances for the process; select hardware and materials.
 - Create drawings and DXF/STEP exports; include BOM and notes.
 - Use calculators to verify loads and ratios where applicable.
 - Add manufacturing notes (deburr, tap sizes, countersink depths).
 - Provide flat patterns for sheet parts and mark bend lines/K-factors if needed.

Deliverables
 - Drawing pack (PDF + DXF/STEP) with BOM, materials, thickness, finishes, and callouts.
 - CAM-ready exports and a short fab checklist.

Resources
 - [West Coast Products](https://wcproducts.com/) — use the exact product documentation.
 - [JVN Mechanical Design Calculator discussion](https://www.chiefdelphi.com/t/paper-jvn-mechanical-design-calculator/153831) — community reference; independently verify inputs and outputs.
 - [REV ION build-system documentation](https://docs.revrobotics.com/ion-build)

Instructions (numbered)
1. Set hole sizes/tolerances for the process (CNC, manual, print); choose hardware/materials.
2. Add manufacturing notes (deburr, tap sizes, countersinks, bend lines/K-factors).
3. Generate drawings + DXF/STEP; include BOM, materials, thickness, finishes, callouts.
4. Verify loads/ratios with calculators where applicable.
5. Assemble fab checklist; review with manufacturing lead.

Example
- Plate: 0.125" 6061, #10 clearance 0.201", 1/4-20 tapped holes marked, deburr all edges, bend line with K-factor 0.4, DXF/STEP attached.

Best practices
- Tailor hole/tolerance to process and hardware; avoid over-tolerancing.
- Include all notes on drawings to prevent shop guessing.
- Keep CAM-ready exports in a known folder and versioned.

Common mistakes
- Missing tap/countersink notes; wrong hole sizes.
- No bend data; wrong K-factor.
- BOM omissions; unlinked exports.

Checklist
- Holes/tolerances set
- Manufacturing notes added
- Drawings + DXF/STEP generated
- BOM complete
- Fab checklist done

Recommended tools
- Drawing templates, DXF/STEP export, WCP/JVN calculators, bend calculators.

Sample log (template)
- Date:
- Parts released:
- Notes added:
- Exports location:
- Issues:

Photos/diagrams
![CAD-to-fabrication release workflow](/img/learning/cad-release-workflow.svg)

The reviewed drawing must identify datums, toleranced critical features, material/thickness, quantity, finish, revision, and the inspection method—not merely resemble this concept diagram.
