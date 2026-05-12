export default function Research() {
  return (
    <>
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container-xl">
          <h1 className="text-5xl font-bold mb-4">Research Areas</h1>
          <p className="text-xl text-gray-300">Advancing the frontiers of robot learning and perception</p>
        </div>
      </div>

      <div className="container-xl py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <h2 className="subsection-heading">Flow Matching for Visuomotor Control</h2>
            <p className="text-gray-700 mb-4">
              Flow matching policies learn continuous velocity fields that transport noise to actions, enabling fast deterministic inference for robot manipulation. Our recent work addresses the critical mismatch between training (pointwise velocity optimization) and inference (numerical integration of those fields) by introducing four complementary remedies:
            </p>
            <ul className="space-y-3 text-gray-700 ml-4">
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">→</span>
                <span><strong>Auxiliary Velocity Regression:</strong> Rectified flow velocity regression providing uniform temporal supervision</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">→</span>
                <span><strong>Multi-Step Trajectory Consistency:</strong> Direct supervision addressing integrated displacement over trajectory segments</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">→</span>
                <span><strong>Velocity Field Regularization:</strong> Smoothness enforcement to prevent oscillations</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">→</span>
                <span><strong>Higher-Order Integration:</strong> Fourth-order Runge-Kutta reducing global discretization error</span>
              </li>
            </ul>
            <p className="text-gray-700 mt-4">
              These methods achieve 70-60% success on long-horizon tasks where baseline approaches score 0%, and 100% accuracy on precision tool placement.
            </p>
          </div>

          <div>
            <h2 className="subsection-heading">Safety in Imitation Learning</h2>
            <p className="text-gray-700 mb-4">
              While imitation learning demonstrates remarkable performance on complex manipulation tasks, these policies often fail due to extreme sensitivity to initial conditions and compounding drift. Our work focuses on safety verification and monitoring for deployed policies:
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <p className="text-gray-800">
                We develop task-agnostic safety monitoring frameworks that enable robots to identify unsafe conditions and defer decisions to human operators. This is essential for field robotics applications where task success alone is insufficient—safety assurance must be equally prioritized.
              </p>
            </div>
          </div>

          <div>
            <h2 className="subsection-heading">Assistive Robotics Applications</h2>
            <p className="text-gray-700 mb-4">
              Our algorithms are designed for real-world assistive applications where robots help humans with daily tasks. We focus on:
            </p>
            <ul className="space-y-3 text-gray-700 ml-4">
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span>Learning manipulation skills from human demonstrations</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span>Vision-based perception for robust task execution</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span>Safe deployment in shared human-robot spaces</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span>Adaptive policies that handle real-world variability</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
            <h3 className="font-bold text-lg mb-3">Interested in Collaboration?</h3>
            <p className="text-gray-700">
              We are open to collaborations with other research groups, robotics companies, and institutions working on related problems. Please reach out to discuss potential partnerships.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
