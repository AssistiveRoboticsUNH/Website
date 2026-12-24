---
title: "Visuomotor control"
topics: ["Visuomotor policy", "Flow matching", "NeRF", "Koopman operators"]
figure: 2026-trajectory-consistent-flow-matching
image: /images/research/visuomotor-control.jpg
imageAlt: "Three panels on a Franka arm reaching for a blue bowl. (a) Standard flow matching: red, curved flow paths from noise samples drift away from the expert trajectory. (b) Trajectory-consistent training: teal, straight flow paths converge on the expert trajectory, with its four training losses and RK4 inference listed below. (c) The evaluation tasks: cereal pouring, bell pepper placing and cup stacking on a Franka FR3, screwdriver placement on a Spot arm, and three MetaWorld simulation tasks."
caption: "Standard flow matching trains pointwise velocity targets, and its integrated flow paths drift from the expert trajectory. Trajectory-level supervision with RK4 inference yields straight, consistent flow paths that converge to the expert actions."
---

A visuomotor policy maps what the robot's cameras see directly to actions. Flow matching policies learn a velocity field that transports noise to actions and run fast at inference. Their training supervises that field at isolated, independently sampled times, while inference integrates it step by step, so small per-step errors compound and carry the robot away from the demonstrated trajectory. Trajectory-Consistent Flow Matching closes this train-inference gap by supervising the integrated displacement of the velocity field over trajectory segments.

A Koopman policy replaces the nonlinear visuomotor map with a linear operator on a learned latent, so a control step costs one matrix-vector product. A single operator fitted to a whole long-horizon skill sets no bound on how far one step can magnify an error, and its prediction drifts over hundreds of open-loop steps. MoK treats a manipulation skill as piecewise linear: at every step a gate composes an operator from a bank of Koopman operators, and the contraction of the composed operator has a closed form that stays below one from initialization onward.
