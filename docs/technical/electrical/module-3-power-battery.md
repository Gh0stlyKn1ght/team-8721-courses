---
title: Module 3 — Power & Battery Management
---

> **Learning-source boundary — source links reviewed October 2, 2026.** Use the maintained sources and the exact component manuals for electrical instruction. This page is a supervised team practice outline, not wiring authorization or proof of safe completion.

## Learn from maintained sources

- [WPILib electrical documentation](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/) — maintained control-system, wiring, and power guidance.
- [FIRST FRC technical resources](https://www.firstinspires.org/resources/library/frc/technical-resources) — current inspection and control-system material.

Objective: avoid brownouts and manage batteries safely.

Prereqs: Wired board and breaker map.

Steps
 - Size breakers appropriately; balance loads across the PDH/PDP.
 - Test and log batteries; set pass/fail criteria; retire weak packs.
 - Secure battery mounts and cables; verify strain relief.
 - Use correct gauge for high-current runs; keep lengths short where possible.
 - Verify PDH/PDP firmware where applicable; check logs for brownouts after drive tests.

Deliverables
 - Battery log with pass/fail, rotation plan, and breaker map.
 - Battery handling SOP (charge, cooldown, retirement, transport).

Resources
 - [FRC Battery Guide discussion](https://www.chiefdelphi.com/t/paper-frc-battery-guide/117671) — community background only; current FIRST and manufacturer sources control.

Instructions (numbered)
1. Create breaker map and balance loads across PDH/PDP.
2. Use correct gauge for high-current runs; minimize length; secure mounts and strain relief.
3. Test batteries (internal resistance/voltage under load); log results and set pass/fail criteria.
4. Rotate batteries; retire weak packs; define charge/cooldown/transport SOP.
5. Verify PDH/PDP firmware; check logs for brownouts after drive tests.

Example decision record
- Record the component, conductor, permitted protection range, chosen protection, manufacturer source, current FIRST-rule source, test result, and reviewer. Do not reuse breaker, wire-gauge, torque, or battery-health thresholds from an older robot without rechecking the current sources and the actual component.

Best practices
- Label and date batteries; track cycles.
- Keep cables short and well-strained; avoid sharp bends.
- Review logs after drive tests to catch brownouts early.

Common mistakes
- Reusing weak batteries in matches.
- Undersized wire for high loads; long runs causing voltage drop.
- No SOP for charging/cooling/transport.

Checklist
- Breaker map balanced
- Correct gauge and strain relief on high-current runs
- Battery tests logged; pass/fail set
- Rotation/retirement plan in place
- PDH/PDP firmware/log check done

Recommended tools
- Battery tester (IR/voltage), labeler, torque tool for lugs, log viewer for PDH/PDP/brownouts.

Sample log (template)
- Date:
- Battery IDs tested:
- Results (IR/voltage):
- Pass/Fail and notes:
- Actions (retire/rotate):

## Visual walkthrough

![Electrical inspection flow from authority check through reinspection](/img/learning/electrical-inspection-flow.svg)

Use the diagram to create a breaker map for the training board. Every protection and conductor choice must point to a current source; a clean-looking board is not enough.
