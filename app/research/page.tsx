export default function Research() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Research</h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-3xl">
          <div className="mb-12">
            <h2>Flow Matching for Visuomotor Control</h2>
            <p>
              Flow matching policies learn continuous velocity fields that transport noise to actions, enabling fast deterministic inference for robot manipulation. We address the critical mismatch between training—which optimizes pointwise velocity objectives—and inference, which requires numerical integration.
            </p>
            <p>
              Our approach introduces four complementary techniques: (1) auxiliary rectified flow velocity regression with uniform temporal supervision, (2) multi-step trajectory consistency supervision, (3) velocity field regularization to prevent oscillations, and (4) higher-order integration schemes. These methods achieve 70-60% success on long-horizon manipulation tasks where baseline approaches score 0%.
            </p>
          </div>

          <div className="mb-12">
            <h2>Safety in Imitation Learning</h2>
            <p>
              Imitation learning demonstrates strong performance on complex manipulation tasks, but policies often fail due to sensitivity to initial conditions and compounding drift. We develop task-agnostic safety monitoring frameworks that enable robots to identify unsafe conditions and defer critical decisions to human operators.
            </p>
            <p>
              This is essential for field robotics where task success alone is insufficient—safety assurance must be equally prioritized. Our work ensures that learned policies can operate safely within their training distribution while maintaining awareness of out-of-distribution scenarios.
            </p>
          </div>

          <div className="mb-12">
            <h2>Assistive Robotics</h2>
            <p>
              We develop algorithms for real-world assistive applications where robots help humans with complex manipulation tasks. Our focus includes learning from human demonstrations, vision-based perception, safe human-robot interaction, and adaptation to real-world variability.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
