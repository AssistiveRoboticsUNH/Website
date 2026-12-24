---
title: "Imitation learning"
topics: ["Learning from demonstration", "Behavior cloning", "Inverse RL", "Motion learning", "Stable dynamics"]
figure: 2023-stable-dynamics-quadratic-programming
image: /images/research/imitation-learning.jpg
imageAlt: "Two photos of an ABB YuMi robot arm with green streamlines of a learned dynamical system drawn over them. In each, every streamline bends toward a blue block, the goal of a pick-and-place task, placed high in the left photo and low in the right."
caption: "Streamlines of the dynamical system LSD-IQP learns for a pick-and-place task on the YuMi, converging to the goal block in two positions."
link:
  label: "Visit RahaTech"
  url: "https://rahatechllc.com/"
---

A major goal of learning from demonstration is task generalization through observation of a teacher: encoding a demonstrated motion so that a similar motion can be generated in new contexts. A robust trajectory learning algorithm has to learn from few demonstrations and still adapt when the goal or the starting position changes. We model demonstrated motion as a dynamical system that converges to the goal. LSD-IQP learns an energy function and an autonomous dynamical system from demonstrations through semi-infinite quadratic programming, with energy constraints that ensure convergence to a single goal position.

Imitation learning frameworks typically assume that a domain expert's demonstration always contains a correct way of doing the task. In the real world, domain experts give demonstrations that contain an incorrect or potentially unsafe way of doing the task, through fatigue or a lack of knowledge of robotics. R-MaxEnt learns the policy directly from the demonstrations and solves a min-max problem that uses the entropy of the model to give adversarial demonstrations low weight.

Professor Begum co-founded RahaTech, a home robot platform that pairs an autonomous robot with smart-home sensors and is deployed in households.
