---
title: Electrical 200 (Contributor)
---

Prereqs: Electrical 100.

Required reading
- Electrical standards; battery management module.

Tasks
- Wire a subsystem with CAN/power; document breaker map and CAN IDs.
- Run continuity/CAN health checks; log and fix issues.

Sign-off
- Mentor verifies routing, labeling, and checklist completion.

Best practices
- Keep power/signal separated; add strain relief near moving parts.
- Check CAN IDs and breaker maps into the doc; retest after fixes.

Common mistakes
- No labels; skipped pull-tests; no rerun after rework.

Checklist
- Subsystem wired; breaker/CAN maps documented
- Continuity/CAN checks logged and passed

Evidence to attach
- Breaker/CAN maps
- Continuity/CAN check logs
- Photos of routing/labeling

## Contributor lab

Wire an approved training subsystem from a released interface sheet. Predict power, return, communication, and sensor paths before installation. Record the expected measurements at defined checkpoints. Introduce or use a mentor-provided safe fault, isolate it without random rewiring, repair it, and repeat the original inspection and functional test.

## Self-check

1. Can the fault be localized from evidence before disconnecting anything?
2. Are CAN identity, termination/topology, connector retention, and physical routing all checked?
3. Which changes require the breaker map, wiring diagram, firmware/configuration record, or BOM to change?
4. Did the post-repair test repeat every affected check?

## Mentor sign-off rubric

The reviewer checks diagram-to-hardware traceability, diagnostic reasoning, routing/strain relief, measurement records, controlled repair, and complete retest using [Readiness & Assessment](/docs/training/readiness-and-assessment).
