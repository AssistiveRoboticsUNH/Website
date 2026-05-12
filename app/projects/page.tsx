import Image from 'next/image';
import Link from 'next/link';

export default function Projects() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Research Projects</h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="space-y-16">
          {/* Dementia Care Robot */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-gray-100 order-2 md:order-1">
              <Image
                src="/robot-dementia.jpg"
                alt="Dementia Care Robot"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="order-1 md:order-2">
              <h2>Dementia Care Robot & Smart Home System</h2>
              <p className="text-gray-600 mb-4">
                <strong>Funding:</strong> $2.8M National Institute on Aging (Award R01AG075892)
              </p>

              <p>
                The Robots for Aging project develops socially assistive robots paired with smart home technology to help seniors with Alzheimer's disease and related dementias age in place while reducing caregiver burden.
              </p>

              <h3 className="mt-6 mb-3">How It Works</h3>
              <p>
                An AI-enabled robot monitors residents through smart home sensors and IoT devices, triggering personalized care protocols including medication reminders, safety alerts, exercise routines, and appliance assistance. The system adapts to individual home layouts and uses computer vision for activity recognition.
              </p>

              <h3 className="mt-6 mb-3">Team</h3>
              <ul className="text-sm text-gray-700 space-y-1 mb-4">
                <li>• <strong>Momotaz Begum</strong> – Computer Science (AI & Technical Development)</li>
                <li>• <strong>Sajay Arthanat</strong> – Occupational Therapy</li>
                <li>• <strong>Jing Wang</strong> – Nursing (Ethical Implications)</li>
                <li>• <strong>Dain LaRoche</strong> – Health & Human Services (Exercise Protocols)</li>
              </ul>

              <p className="text-sm text-gray-600 italic mb-4">
                "Generalist AI is not ready yet to be deployed in robots that directly serve humans in community settings." – Momotaz Begum
              </p>

              <a
                href="https://www.unh.edu/unhtoday/2025/11/unhs-dementia-care-robot-project-enters-home-testing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline font-medium text-sm"
              >
                Read the full UNH Today article →
              </a>
            </div>
          </div>

          <hr className="my-8" />

          {/* Robots for Foraging */}
          <div className="max-w-3xl">
            <h2>Robots for Foraging & Harvesting</h2>
            <p className="text-gray-600 mb-4">
              Autonomous systems for agricultural robotics
            </p>

            <p className="mb-4">
              This project develops autonomous robotic systems for agricultural tasks including foraging and harvesting. The research addresses challenges in autonomous navigation, object recognition, and manipulation in unstructured outdoor environments.
            </p>

            <p className="mb-6">
              The team investigates methods for robots to learn agricultural tasks through demonstration and interaction with the environment, extending CARL Lab's expertise in learning-based control to agricultural applications.
            </p>

            <a
              href="https://robotsforaging.cs.unh.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline font-medium"
            >
              Visit Robots for Foraging project site →
            </a>
          </div>

          <hr className="my-8" />

          {/* Research Areas */}
          <div>
            <h2>Research Areas</h2>
            <p className="mb-8 text-gray-700">
              CARL Lab conducts research across multiple complementary areas:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3>Learning from Demonstration</h3>
                <p className="text-sm text-gray-700">
                  Developing algorithms for robots to learn manipulation, assistance, and care behaviors from human demonstrations, reducing manual programming requirements.
                </p>
              </div>
              <div>
                <h3>Temporal Feature Extraction</h3>
                <p className="text-sm text-gray-700">
                  Understanding relationships between spatial features across time from video to help robots comprehend sequential human tasks.
                </p>
              </div>
              <div>
                <h3>Policy Learning from Video</h3>
                <p className="text-sm text-gray-700">
                  Learning high-level task policies from video using hierarchical approaches and automated feature selection for improved efficiency.
                </p>
              </div>
              <div>
                <h3>Trajectory Learning</h3>
                <p className="text-sm text-gray-700">
                  Developing methods for robots to learn motion tasks with robustness to spatial and temporal variations through various control strategies.
                </p>
              </div>
              <div>
                <h3>Activity Recognition</h3>
                <p className="text-sm text-gray-700">
                  Using interval temporal relations and wearable sensors to recognize human activities and behaviors for assistive applications.
                </p>
              </div>
              <div>
                <h3>Robot-Mediated Intervention</h3>
                <p className="text-sm text-gray-700">
                  Designing deep reinforcement learning approaches for structured sequential tasks in behavioral and therapeutic interventions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
