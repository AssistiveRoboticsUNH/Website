import Image from 'next/image';

export default function Research() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Research</h1>
        </div>
      </div>

      <div className="relative h-64 md:h-80 w-full bg-gray-100 overflow-hidden">
        <Image
          src="/research-header.png"
          alt="CARL Lab Research"
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="container py-16">
        <div className="max-w-4xl">
          <div className="mb-16">
            <h2>Current Research Focus</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our current research concentrates on developing robust visuomotor policies through flow matching techniques and ensuring safe deployment of learned behaviors in real-world assistive applications.
            </p>
          </div>

          {/* Flow Matching Research */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border-l-4 border-[#cc0000] mb-12">
            <div className="h-1 bg-[#cc0000]"></div>
            <div className="p-8">
              <div className="flex items-start gap-2 mb-2">
                <span className="inline-block bg-[#cc0000] text-white text-xs font-bold px-3 py-1 rounded">FEATURED</span>
              </div>
              <h3 className="text-3xl font-bold text-[#1a3a52] mb-6">Trajectory-Consistent Flow Matching</h3>
              <p className="text-gray-700 mb-6">
                <strong>Led by:</strong> Riad Ahmed, Sujosh Nag, Moniruzzaman Akash, Mostafa Hussein, Momotaz Begum
              </p>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                Flow matching policies learn continuous velocity fields that transport noise to actions, enabling fast deterministic inference for robot manipulation. Our recent work addresses a critical mismatch between training—which optimizes pointwise velocity objectives—and inference, which requires numerical integration of those fields.
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h4 className="font-bold text-[#1a3a52] mb-4">Key Contributions</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <li className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <span>Auxiliary rectified flow velocity regression with uniform temporal supervision</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <span>Multi-step trajectory consistency supervision addressing integrated displacement</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <span>Velocity field regularization to prevent oscillations</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#cc0000] font-bold">→</span>
                    <span>Higher-order integration schemes (Runge-Kutta) reducing discretization error</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#1a3a52] text-white rounded-lg p-6 mb-6">
                <h4 className="font-bold mb-3">Results</h4>
                <p className="text-lg">70-60% success on long-horizon tasks where baselines score 0%, 100% accuracy on precision tool placement</p>
              </div>

              <a href="https://arxiv.org/abs/2605.08511" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#cc0000] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#b30000] transition">
                Read on arXiv →
              </a>
            </div>
          </div>

          {/* Safety Research */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border-l-4 border-[#cc0000] mb-12">
            <div className="h-1 bg-[#cc0000]"></div>
            <div className="p-8">
              <h3 className="text-3xl font-bold text-[#1a3a52] mb-6">Safety in Visuomotor Policies</h3>
              <p className="text-gray-700 mb-6">
                <strong>Led by:</strong> Riad Ahmed, Moniruzzaman Akash, Momotaz Begum
              </p>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                While imitation learning demonstrates strong performance on complex manipulation tasks, policies often fail due to sensitivity to initial conditions and compounding drift. This project develops safety monitoring frameworks that enable robots to identify unsafe conditions and defer critical decisions to human operators.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-bold text-[#1a3a52] mb-3">Challenge</h4>
                  <p className="text-gray-700 text-sm">Safety assurance is essential for field robotics where task success alone is insufficient.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-bold text-[#1a3a52] mb-3">Solution</h4>
                  <p className="text-gray-700 text-sm">Task-agnostic safety monitoring that works across different robot platforms without task-specific tuning.</p>
                </div>
              </div>

              <p className="text-gray-700 mb-6">Our work ensures learned policies can operate within their training distribution while maintaining awareness of out-of-distribution scenarios.</p>

              <div className="flex gap-4">
                <a href="https://arxiv.org/abs/2605.01201" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#1a3a52] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#0f2639] transition">
                  To Do or Not to Do →
                </a>
                <a href="https://arxiv.org/abs/2605.01195" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#cc0000] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#b30000] transition">
                  TAIL-Safe →
                </a>
              </div>
            </div>
          </div>

          {/* Assistive Applications */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border-l-4 border-[#cc0000] mb-12">
            <div className="h-1 bg-[#cc0000]"></div>
            <div className="p-8">
              <h3 className="text-3xl font-bold text-[#1a3a52] mb-6">Dementia Care Robot & Assistive Systems</h3>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                Our work extends beyond manipulation to assistive applications where robots help humans with daily living activities. Current focus includes dementia care systems that use AI planning to generate personalized care protocols.
              </p>

              <h4 className="font-bold text-[#1a3a52] mb-4">Applications</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex gap-3">
                  <span className="text-[#cc0000] font-bold text-xl">✓</span>
                  <div>
                    <div className="font-semibold text-[#1a3a52]">Medication & Adherence</div>
                    <p className="text-sm text-gray-700">Reminders and monitoring for medication compliance</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-[#cc0000] font-bold text-xl">✓</span>
                  <div>
                    <div className="font-semibold text-[#1a3a52]">Safety Monitoring</div>
                    <p className="text-sm text-gray-700">Alerts and anomalous activity detection</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-[#cc0000] font-bold text-xl">✓</span>
                  <div>
                    <div className="font-semibold text-[#1a3a52]">Rehabilitation</div>
                    <p className="text-sm text-gray-700">Guided exercise routines for neurorehabilitation</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-[#cc0000] font-bold text-xl">✓</span>
                  <div>
                    <div className="font-semibold text-[#1a3a52]">Daily Living Support</div>
                    <p className="text-sm text-gray-700">Appliance assistance and activity support</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#1a3a52] to-[#2c5aa0] text-white rounded-lg p-6">
                <p className="font-semibold mb-2">Funded by National Institute on Aging</p>
                <p className="text-3xl font-bold mb-3">$2.8M Grant</p>
                <p className="text-sm opacity-90">Multidisciplinary collaboration across occupational therapy, nursing, and kinesiology</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-12 mt-16">
            <h2 className="text-3xl font-bold text-[#1a3a52] mb-2">Research Methodology</h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl">
              Our research pipeline is grounded in practical validation and real-world deployment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#cc0000] text-white font-bold">
                    01
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#1a3a52] mb-2">Real Robot Validation</h3>
                  <p className="text-gray-700 text-sm">
                    All algorithms tested on Spot, Stretch, Franka, YuMi, and more
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#cc0000] text-white font-bold">
                    02
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#1a3a52] mb-2">Scalable Approaches</h3>
                  <p className="text-gray-700 text-sm">
                    Methods work across different morphologies and task domains
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#cc0000] text-white font-bold">
                    03
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#1a3a52] mb-2">Safety-First Design</h3>
                  <p className="text-gray-700 text-sm">
                    Every algorithm includes verification for safe deployment
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#cc0000] text-white font-bold">
                    04
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#1a3a52] mb-2">Human-Centered Focus</h3>
                  <p className="text-gray-700 text-sm">
                    Research driven by real assistive needs and end-user validation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
