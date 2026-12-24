---
title: "Run-time safety monitoring"
topics: ["Safety", "Run-time monitoring", "Failure detection", "Safe control"]
figure: 2026-tail-safe
image: /images/research/safety-monitoring.jpg
imageAlt: "TAIL-Safe system diagram. Top left: multi-view photos of a Franka arm at a table are turned into a Gaussian Splatting simulator, combined with robot dynamics and a scene alignment step. Top right: safe and unsafe rollouts of the trained flow policy in the simulator, which become training samples for WeightNet and the Q-value network. Bottom: a real robot rollout whose Q-value stays above zero, and two simulated rollouts, one where the Q-value falls below zero and the task fails, one where it dips and recovers."
caption: "Rollouts of a trained flow policy in a Gaussian Splatting digital twin train the Q-value function that then monitors real and simulated rollouts."
---

Task success has historically been the primary measure of policy performance in imitation learning. Flow matching and diffusion policies can fail even within their training distribution, through extreme sensitivity to initial conditions and approximation errors that compound into drift, and out-of-distribution scenarios are common in the field. A prerequisite for deployment is a basic assurance that the task will be executed at run time the way it was learned from demonstrations. Without that assurance, the policy should not roll out.

TAIL-Safe identifies, for a trained policy, the set of states from which it empirically succeeds. It learns a Lipschitz-continuous safety Q-function from three task-agnostic criteria, visibility, recognizability and graspability, using a Gaussian Splatting digital twin that collects failure data without risk to the robot. When the policy proposes an action outside that set, a recovery step inspired by Nagumo's theorem steers it back. To explain a failure as well as detect it, MIND decomposes the policy's internal activations with a sparse autoencoder and reports the named features that contributed most to the alarm.

For stochastic control systems whose noise distribution is known, we compute safe policies by reducing the safety objective to a standard average-reward MDP objective that linear programs solve.
