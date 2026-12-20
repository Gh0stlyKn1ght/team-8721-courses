---
title: Process Planning & Quality Assurance
description: Plan a safe fabrication job, verify the first article, control revisions, and document nonconforming parts.
---

# Process Planning & Quality Assurance

## Traveler

Create one traveler per part or batch. It stays with the work until accepted.

| Field | Required entry |
| --- | --- |
| Part | Part number/name, quantity, subsystem |
| Source | Released drawing/model link and revision |
| Material | Specification, stock size, source, heat/lot if required |
| Process | Ordered operations and approved machine/tool |
| Setup | Datums, workholding, tool list, coordinate/orientation notes |
| Safety | Authorization, PPE, guards/controls, special hazards, stop conditions |
| Inspection | Characteristic, tolerance, measurement method, sample frequency |
| Ownership | Planner, operator, inspector, date |

## Preflight review

- Drawing/model revision matches the release record.
- Units, quantity, material, finish, tolerances, and critical interfaces are explicit.
- Stock and tool access are confirmed before setup.
- Workholding resists cutting forces without damaging the part.
- The operator is trained and authorized for the exact machine/process.
- Long hair, jewelry, loose clothing, chips, dust, noise, heat, and sharp-edge controls are addressed.
- A first-article inspection point occurs before irreversible batch work.

This checklist is not machine training. Stop if the shop-specific procedure or qualified supervision is unavailable.

## First article

Inspect the first completed part against the released requirement. Record actual values for critical dimensions rather than only writing “good.” Use calibrated/verified measurement tools appropriate to the tolerance.

Check at minimum:

- material and thickness;
- overall envelope and hole/feature locations;
- interface pattern and fastener clearance;
- bearing/shaft/press/slip fits where applicable;
- edge condition, burrs, cracks, heat damage, and finish;
- assembly orientation and left/right hand;
- interference against the mating model or physical assembly.

Do not continue the batch until the assigned inspector accepts the first article or the design owner approves a documented deviation.

## Nonconformance control

When a part misses a requirement:

1. label and separate it so it cannot enter assembly accidentally;
2. record the drawing revision, measured result, requirement, quantity affected, and suspected cause;
3. choose **rework**, **use-as-is deviation**, or **scrap** through the authorized design/quality owner;
4. update CAD/drawing only when the design changes—not to hide a manufacturing error;
5. re-inspect the affected characteristics after rework;
6. capture the prevention action if the error could recur.

## Handoff gate

- Accepted quantity and inspection evidence match.
- Parts are deburred, cleaned, and safe to handle.
- Part/revision identity remains visible or travels with the batch.
- Rework/deviation decisions are linked.
- Consumed stock and replacement need are recorded.
- Assembly owner confirms receipt and reports interface failures back to the traveler.

## Learning evidence

A student completes this module by producing one reviewed traveler, one first-article measurement record, and one short reflection explaining the highest-risk characteristic and how the plan controlled it.

## Reference boundary

Topic coverage was checked against [FRCDesign-MKDocs](https://github.com/frcdesign/FRCDesign-MKDocs/tree/dc84d14550bfdff8aed9b183d2ae59178f58dcc4), licensed GPL-3.0. This page is an original team procedure and does not adapt its text or assets. Machine safety and authorization come from the governing school/shop program.
