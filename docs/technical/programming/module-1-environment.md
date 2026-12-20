---
title: Module 1 — Environment & Libraries
---

Objective: get everyone building, deploying, and simulating.

> **Source and license.** Adapted from the [WPILib documentation source](https://github.com/wpilibsuite/wpilib-docs), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Team 8721 added its workflow and evidence requirements.

## Student outcome

Create a reproducible command-based project that another programmer can clone, build, simulate, and deploy.

Prereqs: Team number and a laptop with Windows/macOS/Linux.

> **Choose the target first.** Use the stable, season-matched toolchain for archived 2026 roboRIO work. Use the current official 2027 toolchain only for the controlled [Systemcore migration](./systemcore-transition). Prerelease Systemcore software is moving quickly; record the controller image, WPILib release, Driver Station release, vendordeps, and source date as one compatibility set.

Steps
- Install the official WPILib and Driver Station releases that match the selected 2026 or 2027 target; set the team number in the project, controller configuration, and Driver Station as applicable.
- Install vendor libraries (CTRE Phoenix, REVLib, NavX) via WPILib: Manage Vendor Libraries → Install (online or from vendordeps JSON).
- Create a command-based template project.
- Build and run in Sim GUI; deploy only to the team-approved target controller under the current test plan.
- Use the toolchain bundled with the current WPILib release; let the project's Gradle configuration select the supported JDK rather than installing a guessed Java version.
- Set controller order in DS USB and label controllers to avoid swaps.

Instructions (numbered)
1. Record the target season and controller, then install the matching official WPILib and Driver Station releases.
2. Install vendor libs (CTRE/REV/NavX) via Manage Vendor Libraries (online or vendordeps).
3. Create command-based template; build and run in Sim GUI.
4. If approved hardware is available, deploy to that target; confirm controller identity, communications, Driver Station control, and safe disable behavior.
5. Verify the WPILib-bundled toolchain and GradleRIO dependencies; fix any dependency errors.
6. Set DS USB order; label controllers.

Example
- Template builds in Sim GUI; Driver Station shows the team; CTRE/REV vendordeps installed; Xbox controller mapped and tested in sim.

Best practices
- Keep vendordeps in source control; pin versions per season.
- Verify DS USB order before events; tape labels on controllers.
- Test Sim GUI early to catch input/command wiring issues.
- Document firmware requirements for controllers and keep versions consistent.
- Work on a branch, commit `vendordeps` with the code that needs them, and use a reviewed pull request before merging to the robot branch.

Common mistakes
- Wrong team number in DS/gradle, causing deploy failures.
- Vendordeps not committed → build breaks on other machines.
- Controller order changing event-to-event.

Checklist
- Target season, controller, WPILib, Driver Station, and image versions recorded
- Team number set (VS Code + DS)
- Vendordeps installed and committed
- Template builds/runs in Sim GUI
- (Optional) Approved target-controller deploy and recovery tested
- Controllers ordered/labeled

Recommended tools
- WPILib installer, vendordeps JSONs, DS with USB ordering, Git for vendordeps tracking.

Sample log (template)
- Date:
- Install notes:
- Vendordeps versions:
- Sim/Deploy status:
- Issues/fixes:

Photos/diagrams
![Student evidence loop for simulation, observation, explanation, and recording](/img/learning/simulation-evidence-loop.svg)

Capture the Sim GUI and Driver Station state together with the project revision, WPILib version, vendordeps, expected behavior, and observed result.

Deliverables
- Template robot that builds, runs in Sim GUI, and deploys.
- Notes on vendor library versions installed and device firmware requirements.

Resources
- [Official WPILib installation guide](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-2/wpilib-setup.html)
- [Systemcore Transition for 2027](./systemcore-transition)
- [WPILib New for 2027](https://docs.wpilib.org/en/2027/docs/yearly-overview/yearly-changelog.html)
- [Official WPILib third-party library guidance](https://docs.wpilib.org/en/latest/docs/software/vscode-overview/3rd-party-libraries.html)

### Data to Log
- Dependency versions (vendordeps and WPILib release)
- Controller bindings tested (axes/buttons)
- Sim run status (success/fail) and any deploy logs/errors
