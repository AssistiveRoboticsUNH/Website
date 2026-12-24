---
title: "Demonstration generation and data quality"
topics: ["Demonstration quality", "Demonstration collection", "Synthetic data"]
figure: 2026-hand2robot
image: /images/research/demonstration-generation.jpg
imageAlt: "Hand2Robot pipeline in five stages: (a) a person wearing a head camera and a Myo forearm band demonstrates a task with their hand; (b) metric hand reconstruction; (c) grasp-type and task-phase recognition; (d) retargeting from a hand contact frame to parallel jaws; (e) replay in a Gaussian-splat scene of a Spot robot. Below, an optional grip-force branch from sEMG, and policy learning that fine-tunes a pi-0.5 policy on Spot and Stretch 4."
caption: "Grasp- and phase-conditioned retargeting, Gaussian-splat replay and optional sEMG grip-force labels convert human hand demonstrations into robot policy training data."
---

Most imitation learning algorithms assume access to high-quality demonstrations, an unrealistic expectation when the data comes from non-expert users. Their demonstrations contain inadvertent errors, excessive corrective motions and oscillations, and discarding a whole demonstration for one mistake wastes data that is expensive to collect. GiB identifies and discards the erroneous subtasks inside a demonstration and keeps the high-quality ones, and a metric based on the power spectral density of a trajectory ranks demonstrations with no policy rollouts or expert labels.

Collecting the demonstrations is itself a burden. Teleoperating a robot with a SpaceMouse or a VR controller can impose substantial demands on non-expert users, so Hand2Robot lets people demonstrate a task with their own hands and converts egocentric RGB-D recordings into robot training data. From a single expert trajectory and a short multi-view scan, FTE synthesizes new demonstrations in a 3D Gaussian Splatting scene, treating the expert trajectory as a strong prior so the synthesized motion keeps its shape and phase.
