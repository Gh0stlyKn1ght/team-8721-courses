---
title: Module 4 — Inspection & Reliability
---

> **Learning-source boundary — source links reviewed October 2, 2026.** Use the maintained sources and the exact component manuals for electrical instruction. This page is a supervised team practice outline, not wiring authorization or proof of safe completion.

## Learn from maintained sources

- [WPILib electrical documentation](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/) — maintained control-system, wiring, and power guidance.
- [FIRST FRC technical resources](https://www.firstinspires.org/resources/library/frc/technical-resources) — current inspection and control-system material.

Objective: pass inspection and survive matches.

Prereqs: Wired system and battery plan.

Steps
 - Tug-test every connection; check CAN continuity and IDs.
 - Verify radio mount, PoE/injector, and power; check breaker accessibility.
 - Run full bot power-on test; confirm brownout indicators are clear.
 - Confirm wiring color/labeling meets inspection expectations; secure loose wires/hoses.
 - Test comms to DS and bandwidth usage; confirm radio firmware/current year image if required.
 - Inspect for metal shavings; vacuum/air clear electronics if drilling was done nearby.
 - Re-run pull-tests on high-risk connections (battery, main breaker, radio power) before events.

Deliverables
 - Completed electrical inspection checklist signed before integration.
 - Notes on any remediation required before event inspection.

Resources
 - [REV Robotics documentation](https://docs.revrobotics.com/) — select the exact component and revision.
 - Spectrum wiring guide: Spectrum FRC Electrical Guide.pdf
 - Electrical Bible (legacy fundamentals): UPDATED Electrical Bible.pdf

Instructions (numbered)
1. Tug-test all connections; verify CAN continuity and IDs.
2. Confirm radio mount, PoE/injector, firmware/image, and breaker accessibility.
3. Run full power-on; check logs for brownouts; validate comms to DS and bandwidth.
4. Check labeling/color coding; secure loose wires/hoses; ensure no sharp edges contact wiring.
5. Inspect for metal shavings; vacuum/air clean if any drilling occurred nearby.
6. Re-pull-test high-risk points (battery, main breaker, radio power) before events.

Evidence prompt
- Save the completed current-season inspection record, firmware/version inventory, log evidence, remediation, date, and reviewer. “Looks good” is not a test result.

Best practices
- Use a printed inspection checklist; sign/date.
- Do a quick power cycle and comms check before every event day.
- Keep spare fuses/breakers and labeled spare cables.

Common mistakes
- Skipping re-tests after pit work.
- Loose radio mount/antennas causing intermittent drops.
- Hidden shavings causing intermittent shorts.

Checklist
- Tug tests done (battery/main/radio emphasized)
- CAN IDs/continuity verified
- Radio mount/PoE/firmware checked
- Brownout/log review done
- Labels/color coding correct
- Shavings cleared
- Comms/bandwidth check passed

Recommended tools
- Multimeter, CAN health tool, vacuum/air, labeler, spare fuses/breakers, inspection checklist.

Sample log (template)
- Date:
- Checks performed:
- Issues found:
- Fixes applied:
- Ready for inspection? (Y/N):

Photos/diagrams
![Electrical inspection and reinspection flow](/img/learning/electrical-inspection-flow.svg)

Use the flow to mark which visual, retention, polarity, continuity, communication, power-on, and functional checks apply—and which changes trigger reinspection.
