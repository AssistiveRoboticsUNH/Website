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

      <div className="relative h-48 md:h-64 w-full bg-gradient-to-r from-[#1a3a52] to-[#2c5aa0] overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="container py-16">
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 md:h-96 rounded-lg overflow-hidden bg-gray-100 order-2 md:order-1 shadow-lg">
              <Image
                src="/robot-dementia.jpg"
                alt="Dementia Care Robot"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="text-[#cc0000] font-semibold text-sm tracking-wide uppercase mb-3">Flagship Project</div>
              <h2 className="text-4xl font-bold text-[#1a3a52] mb-2">Dementia Care Robot</h2>
              <p className="text-[#cc0000] font-semibold text-lg mb-6">$2.8M National Institute on Aging</p>

              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                The Robots for Aging project develops socially assistive robots paired with smart home technology to help seniors with Alzheimer's disease and related dementias age in place while reducing caregiver burden.
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="font-bold text-[#1a3a52] mb-4">How It Works</h3>
                <p className="text-gray-700 text-sm">
                  An AI-enabled robot monitors residents through smart home sensors and IoT devices, triggering personalized care protocols including medication reminders, safety alerts, exercise routines, and appliance assistance. The system adapts to individual home layouts and uses computer vision for activity recognition.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-[#1a3a52] mb-4">Multidisciplinary Team</h3>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Momotaz Begum</p>
                      <p className="text-xs text-gray-600">Computer Science (AI & Technical Development)</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Sajay Arthanat</p>
                      <p className="text-xs text-gray-600">Occupational Therapy</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Jing Wang</p>
                      <p className="text-xs text-gray-600">Nursing (Ethical Implications)</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Dain LaRoche</p>
                      <p className="text-xs text-gray-600">Health & Human Services (Exercise Protocols)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#1a3a52] text-white rounded-lg p-4 mb-6">
                <p className="italic text-sm">
                  "Generalist AI is not ready yet to be deployed in robots that directly serve humans in community settings." – Momotaz Begum
                </p>
              </div>

              <a
                href="https://www.unh.edu/unhtoday/2025/11/unhs-dementia-care-robot-project-enters-home-testing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#cc0000] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#b30000] transition"
              >
                Read Full UNH Article →
              </a>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="max-w-3xl">
            <div className="mb-8">
              <div className="text-[#cc0000] font-semibold text-sm tracking-wide uppercase mb-3">Research Initiative</div>
              <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Robots for Foraging & Harvesting</h2>
              <p className="text-lg text-gray-700">Autonomous systems for agricultural robotics</p>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">
              This project develops autonomous robotic systems for agricultural tasks including foraging and harvesting. The research addresses challenges in autonomous navigation, object recognition, and manipulation in unstructured outdoor environments.
            </p>

            <p className="text-gray-700 mb-8 leading-relaxed">
              The team investigates methods for robots to learn agricultural tasks through demonstration and interaction with the environment, extending CARL Lab's expertise in learning-based control to agricultural applications.
            </p>

            <a
              href="https://robotsforaging.cs.unh.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#1a3a52] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#0f2639] transition"
            >
              Visit Project Website →
            </a>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-12">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Research Areas</h2>
          <p className="text-lg text-gray-700 mb-12 max-w-3xl">
            CARL Lab conducts research across multiple complementary areas to advance robotics and assistive technology.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-3">Learning from Demonstration</h3>
              <p className="text-gray-700">
                Developing algorithms for robots to learn manipulation, assistance, and care behaviors from human demonstrations, reducing manual programming requirements.
              </p>
            </div>
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-3">Temporal Feature Extraction</h3>
              <p className="text-gray-700">
                Understanding relationships between spatial features across time from video to help robots comprehend sequential human tasks.
              </p>
            </div>
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-3">Policy Learning from Video</h3>
              <p className="text-gray-700">
                Learning high-level task policies from video using hierarchical approaches and automated feature selection for improved efficiency.
              </p>
            </div>
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-3">Trajectory Learning</h3>
              <p className="text-gray-700">
                Developing methods for robots to learn motion tasks with robustness to spatial and temporal variations through various control strategies.
              </p>
            </div>
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-3">Activity Recognition</h3>
              <p className="text-gray-700">
                Using interval temporal relations and wearable sensors to recognize human activities and behaviors for assistive applications.
              </p>
            </div>
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-3">Robot-Mediated Intervention</h3>
              <p className="text-gray-700">
                Designing deep reinforcement learning approaches for structured sequential tasks in behavioral and therapeutic interventions.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
