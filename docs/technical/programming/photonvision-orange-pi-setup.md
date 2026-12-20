---
title: PhotonVision on Orange Pi 5
description: Current Team 8721 setup guide for imaging, networking, calibrating, and integrating an Orange Pi 5 PhotonVision coprocessor.
---

# PhotonVision on Orange Pi 5

This guide defines the Team 8721 baseline for running PhotonVision on an Orange Pi 5-class coprocessor. Treat the official PhotonVision documentation as the authority for supported images, current release versions, and API details.

> **Version rule:** Keep the **WPILib season**, **PhotonVision release**, and **PhotonLib vendor dependency** on compatible same-season versions. Do not copy an old hard-coded PhotonVision version into a new robot project.

## Architecture

```text
Camera(s)
   │ USB
   ▼
Orange Pi 5
PhotonVision
   │ Ethernet / NetworkTables
   ▼
Robot network ───── Robot controller
                    (Systemcore in 2027)
                       │
                       ▼
                  WPILib robot code
```

For the 2027 season, verify the current Systemcore, WPILib, PhotonVision, PhotonLib, radio, and addressing guidance before releasing the network design. Do not assume the 2026 address or coprocessor workflow is unchanged.

Typical uses include AprilTag detection, camera-to-target measurements, robot pose estimation, targeting, and vision-assisted autonomous behavior.

## 1. Image the Orange Pi

PhotonVision provides a **preconfigured Orange Pi 5 image**. Use that instead of manually assembling Ubuntu, Java, services, and PhotonVision from an old tutorial.

1. Open the current [PhotonVision Quick Installation Guide](https://docs.photonvision.org/en/latest/docs/quick-start/quick-install.html).
2. Download the current Orange Pi image matching your exact hardware, for example Orange Pi 5, 5B, or 5 Pro.
3. Flash the `.img.xz` image using a supported imaging tool.
4. Insert the storage media and boot the Orange Pi.
5. Connect the Orange Pi and your setup computer to the same physical network.
6. Open `http://photonvision.local:5800`.

Do not pin this page to a historical image filename or release number. The installation page should always determine the current artifact.

## 2. Connect cameras

For each camera:

- mount it rigidly
- provide reliable USB connectivity and power
- keep the lens and mount accessible for service
- give the camera a unique name in PhotonVision
- document its physical location on the robot

If multiple USB cameras are used, verify that the coprocessor, USB topology, and camera settings remain stable under the expected load. Do not assume the maximum advertised camera frame rate is the correct operating point for the robot.

## 3. Configure the robot network

PhotonVision recommends static addressing for on-robot reliability.

For **Team 8721**, the FRC team-address prefix is:

```text
10.87.21.xx
```

PhotonVision's current guidance reserves a unique coprocessor address in the `10.TE.AM.xx` range. Use the PhotonVision **Settings → Networking** interface rather than maintaining a separate hand-written Netplan configuration unless there is a specific engineering reason not to.

For Systemcore migration testing, the current 2027 sources—not this 2026-oriented example—must establish the controller address, interface, NetworkTables server, and supported PhotonLib release. Record the complete compatibility set in the [Systemcore software inventory](./systemcore-transition#software-inventory).

### Team settings

In PhotonVision:

1. Set the team number to **robotics**.
2. Give the device a unique hostname, for example `Photon-OrangePi-Front`.
3. Change the coprocessor to a static IP.
4. Assign an unused address in the PhotonVision-recommended coprocessor range.
5. Save and power-cycle the robot network.

Example only:

```text
10.87.21.11
```

Verify the actual address is not already assigned to another robot device.

### Physical network

Use a wired robot-network connection. Follow the current PhotonVision networking diagram for the current FRC radio and network switch configuration.

For 2025-and-later radios, read the current PhotonVision warning regarding radio PoE/DIP-switch configuration before connecting a coprocessor. Incorrect power/network configuration can damage hardware.

## 4. Calibrate each camera

Calibration is required for accurate 3D AprilTag work and pose estimation.

Calibration is specific to:

- the physical camera
- the lens
- the selected resolution

PhotonVision's current calibration workflow uses a **ChArUco calibration board**. Do not substitute a single AprilTag as a camera-calibration procedure.

1. Select the resolution you intend to use.
2. Open the camera calibration workflow in PhotonVision.
3. Print the current recommended calibration target at accurate scale.
4. Keep the target flat.
5. Capture images across the entire camera field of view and from varied angles.
6. Save and verify the calibration.

If the camera resolution changes, recalibrate.

## 5. Create the vision pipeline

For an AprilTag pipeline:

1. Select the camera.
2. Create or configure an AprilTag pipeline.
3. Use the tag family and field layout required by the **current season**.
4. Enable 3D processing only after the camera is calibrated.
5. Verify detections at realistic robot distances and lighting conditions.
6. Record the robot-to-camera transform from measured robot geometry.

Do not hard-code a previous season's tag size, field layout, or target assumptions into this evergreen guide.

## 6. Install PhotonLib in the robot project

PhotonLib is the WPILib vendor dependency used by Java/C++ robot code to consume PhotonVision data.

Use the WPILib vendor-dependency interface and install **PhotonLib** using the current PhotonVision instructions. Do not paste an old Maven version directly into `build.gradle`.

After installation:

- commit the vendordep with the robot project
- build once with internet access before competition
- confirm PhotonLib and PhotonVision are compatible with the current WPILib season

## 7. Read target data

The camera name in code must exactly match the camera name configured in PhotonVision.

```java
import org.photonvision.PhotonCamera;

public class VisionIO {
    private final PhotonCamera camera = new PhotonCamera("FrontCamera");

    public void periodic() {
        var result = camera.getLatestResult();

        if (!result.hasTargets()) {
            return;
        }

        var target = result.getBestTarget();
        double yawDegrees = target.getYaw();
        double pitchDegrees = target.getPitch();

        // Publish/log measurements here.
        // Do not drive actuators directly from unvalidated vision data.
    }
}
```

For mechanisms that consume vision measurements:

- handle loss of target explicitly
- log the measurement timestamp and useful diagnostics
- avoid blocking code
- constrain outputs
- validate behavior in simulation and on real hardware

## 8. Robot pose estimation

For field-relative AprilTag localization, use PhotonVision's current `PhotonPoseEstimator` guidance rather than deriving robot pose from a single target's yaw alone.

You need:

- the correct current-season `AprilTagFieldLayout`
- an accurately measured `Transform3d` from robot origin to camera
- a separate estimator for each camera as required by the current PhotonVision API
- a drivetrain pose estimator capable of accepting timestamped vision measurements

Example constants pattern:

```java
public static final Transform3d ROBOT_TO_FRONT_CAMERA =
    new Transform3d(
        new Translation3d(0.30, 0.00, 0.45),
        new Rotation3d(0.0, 0.0, 0.0)
    );
```

The numbers above are placeholders. Replace them with measurements from the actual robot CAD or physical robot.

## 9. Dual-camera systems

Do not merge cameras into one imaginary camera.

For two cameras:

```text
FrontCamera ── PhotonCamera + robotToCamera transform
RearCamera  ── PhotonCamera + robotToCamera transform
```

Process each camera's timestamped results independently, reject invalid measurements, and feed acceptable pose estimates into the robot's estimator.

Give every camera a unique name even when cameras are attached to different coprocessors.

## 10. Verification checklist

Before calling the vision system competition-ready:

- PhotonVision opens from the robot network
- Team number is robotics
- Coprocessor hostname is unique
- Static IP does not conflict with another robot device
- WPILib, PhotonVision, and PhotonLib season versions are compatible
- Each camera has a unique name
- Each camera is calibrated at its operating resolution
- Robot-to-camera transforms are measured and documented
- Correct current-season field layout is loaded
- Robot code handles missing targets safely
- Vision measurements are logged
- Pose estimates have been compared against known robot positions
- System survives robot reboot and power-cycle testing
- Network and USB connections are mechanically secured

## Troubleshooting

### Dashboard does not open

- confirm the coprocessor and laptop are on the same physical network
- try the device's assigned IP and port `5800`
- confirm the device hostname and IP in PhotonVision networking settings

### PhotonVision does not connect to the robot

Verify:

- team number is **robotics**
- the NetworkTables server option is configured according to current PhotonVision guidance
- robot code and PhotonVision are using compatible season releases
- the robot is powered and reachable
- the camera name in code matches the PhotonVision UI

### Pose jumps or drifts

Check:

- calibration resolution
- calibration quality
- robot-to-camera transform
- correct field layout
- tag visibility and ambiguity
- measurement timestamps
- estimator rejection thresholds

### USB camera disconnects

Check:

- cable retention
- USB power budget
- hub quality if a hub is used
- thermal stability
- kernel/device logs on the coprocessor

## Official references

- [PhotonVision Quick Installation](https://docs.photonvision.org/en/latest/docs/quick-start/quick-install.html)
- [PhotonVision Networking](https://docs.photonvision.org/en/latest/docs/quick-start/networking.html)
- [PhotonVision Camera Calibration](https://docs.photonvision.org/en/latest/docs/quick-start/camera-calibration.html)
- [Installing PhotonLib](https://docs.photonvision.org/en/latest/docs/programming/photonlib/adding-vendordep.html)
- [Getting Target Data](https://docs.photonvision.org/en/latest/docs/programming/photonlib/getting-target-data.html)
- [PhotonPoseEstimator](https://docs.photonvision.org/en/latest/docs/programming/photonlib/robot-pose-estimator.html)
- [Systemcore Transition for 2027](./systemcore-transition)

## Team rule

If this page and the current PhotonVision documentation disagree, **the current PhotonVision documentation wins**. Update this guide after verifying the newer workflow on Team 8721 hardware.
