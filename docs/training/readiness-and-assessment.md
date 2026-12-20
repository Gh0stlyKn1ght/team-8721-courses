---
title: Readiness & Assessment
description: Shared self-checks, mentor review criteria, and a cross-discipline robotics capstone.
---

# Readiness & Assessment

Training is complete when a student can perform a bounded task safely, explain the reasoning, produce evidence, recognize uncertainty, and hand the work to someone else. Reading pages or checking boxes alone is not readiness.

## Level meanings

| Level | Student behavior | Required supervision |
| --- | --- | --- |
| 100 — Foundation | Follows the current procedure, names hazards, performs one bounded task, and records evidence | Direct supervision and task-specific authorization |
| 200 — Contributor | Plans and completes subsystem work, diagnoses common faults, and asks for review at release points | Oversight appropriate to the task and governing procedure |
| 300 — Lead | Defines interfaces, reviews evidence, coordinates other roles, teaches without granting false authorization, and preserves a fallback | Mentor/adult review for safety, release, rules, and team authority |

## Universal self-check

For any task, the student must be able to answer:

1. What problem are we solving, and what is outside scope?
2. Which current source or released revision controls the work?
3. What can hurt a person, damage equipment, violate a rule, or block another team member?
4. What result do we expect, and how will we measure it?
5. What result requires us to stop, revert, isolate, or ask for help?
6. What evidence and handoff will let another person reproduce the result?

## Mentor review rubric

Score each category as **Not yet**, **With prompts**, or **Independent within scope**.

| Category | Evidence to inspect |
| --- | --- |
| Safety and authority | Student identifies the governing procedure, supervisor, hazards, safe state, and stop conditions |
| Technical reasoning | Student explains inputs, constraints, interfaces, and why the chosen method fits |
| Execution quality | Work matches the released requirement and relevant standard |
| Verification | Test has an expected result, measured observation, failure handling, and repeatability evidence |
| Documentation | Revision, configuration, tools, results, limitations, and next action are recorded |
| Handoff | Another student can find, inspect, maintain, and if necessary reverse the work |

A 100-level sign-off requires no **Not yet** ratings. A 200-level sign-off requires **Independent within scope** in execution, verification, and documentation. A 300-level sign-off additionally requires successful interface coordination, review of another student's evidence, and a tested fallback or recovery plan.

## Cross-discipline capstone

Use a low-energy training mechanism, simulation, or approved test fixture—not an unsupervised competition robot.

1. Strategy/design defines one measurable function and success threshold.
2. CAD/mechanical documents the interface and builds or models the mechanism.
3. Electrical/pneumatics documents energy and signal paths when applicable.
4. Programming or manual test control produces repeatable inputs and logs results.
5. Fabrication records revision and first-article checks for any manufactured part.
6. Business/media creates an accurate, privacy-safe explanation for a public audience.
7. The team runs three trials, records failures, makes one justified improvement, and presents the evidence.

The capstone passes when the function is demonstrated repeatably, every artifact identifies its revision/configuration, safety and authority are clear, limitations are stated, and another student can repeat the test.

Use the [Test Plan](/docs/templates/test-plan), [Decision Record](/docs/templates/decision-record), and [Release Checklist](/docs/templates/release-checklist).
