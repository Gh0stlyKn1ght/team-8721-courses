---
title: ROS 2 Foundations
description: An off-season student introduction to ROS 2 nodes, topics, and the ROS graph.
---

# ROS 2 Foundations

> **Source and license:** Adapted for Team 8721 students from [ROS 2 Documentation](https://github.com/ros2/ros2_documentation), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: local learning sequence, team workflow, and verification checklist.

ROS 2 is an advanced-robotics learning environment. It is useful for off-season prototypes, perception, navigation, and research projects. It does not replace WPILib or current FIRST requirements for the competition robot.

## Learning target

Understand how a distributed robot system is broken into small, inspectable processes and how to observe the data moving between them.

## Core model

- A **node** has one focused job, such as publishing sensor data or commanding a drive controller.
- A **topic** carries a stream of messages between publishers and subscribers.
- A **service** performs a request-and-response action.
- An **action** represents a longer-running goal that can report feedback or be canceled.
- The **ROS graph** is the live map of nodes and their connections.

This separation maps well to good FRC architecture: clear ownership, observable state, and interfaces that can be tested without guessing.

## First lab

1. Install a supported ROS 2 distribution on a non-competition development machine.
2. Follow the official beginner node tutorial with a small sample system such as turtlesim.
3. Use the command line to list running nodes and inspect at least one topic.
4. Write a one-page map: node name, input, output, purpose, and how you know it is healthy.
5. Compare that map with one FRC subsystem/command flow in the team codebase.

## Evidence of understanding

- A terminal capture showing active nodes and a topic inspection.
- A diagram of a publisher, subscriber, and message flow.
- A short explanation of how you would detect a missing sensor message or unresponsive node.

## Continue learning

- [ROS 2 documentation](https://docs.ros.org/en/rolling/)
- [Robotics Technology Ecosystem](/docs/training/technology-stack)
