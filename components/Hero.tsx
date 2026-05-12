import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="bg-white">
      {/* Main Hero Section */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Logo and Main Content */}
          <div className="md:col-span-2">
            <div className="mb-8 flex items-center gap-4">
              <div className="relative h-20 w-20 flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="CARL Lab Logo"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#cc0000] tracking-widest uppercase">Cognitive Assistive Robotics Lab</p>
                <h1 className="text-3xl md:text-4xl font-bold text-[#1a3a52] leading-tight">
                  Research in<br/>Robot Learning
                </h1>
              </div>
            </div>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-2xl">
              Developing learning and perception algorithms for robots to enable safe, effective human-robot interaction in assistive applications. Our work combines imitation learning, visuomotor control, and safety verification.
            </p>

            {/* Key Research Metrics */}
            <div className="grid grid-cols-3 gap-6 mb-8 py-6 border-y border-gray-200">
              <div>
                <div className="text-3xl font-bold text-[#cc0000] mb-1">17</div>
                <p className="text-xs text-gray-600 uppercase tracking-wide">Publications</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#cc0000] mb-1">9</div>
                <p className="text-xs text-gray-600 uppercase tracking-wide">Active Projects</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#cc0000] mb-1">6+</div>
                <p className="text-xs text-gray-600 uppercase tracking-wide">Robot Platforms</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/research"
                className="inline-block bg-[#cc0000] text-white font-bold py-5 px-10 rounded-lg hover:bg-[#b30000] transition shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                View Research →
              </Link>
              <Link
                href="/publications"
                className="inline-block bg-[#1a3a52] text-white font-bold py-5 px-10 rounded-lg hover:bg-[#0f2639] transition shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Papers & Videos
              </Link>
              <Link
                href="/team"
                className="inline-block border-2 border-[#1a3a52] text-[#1a3a52] font-bold py-5 px-10 rounded-lg hover:bg-[#1a3a52] hover:text-white transition shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
              >
                Our Team
              </Link>
            </div>
          </div>

          {/* Quick Links Panel */}
          <div className="bg-gradient-to-br from-[#1a3a52] to-[#2c5aa0] text-white rounded-lg p-8 shadow-lg h-fit sticky top-6">
            <h3 className="font-bold text-lg mb-6">Research Focus</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-[#99ff99] font-bold text-lg flex-shrink-0">→</span>
                <div>
                  <p className="font-semibold text-sm mb-1">Flow Matching</p>
                  <p className="text-xs opacity-80">Trajectory-consistent policies</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#99ff99] font-bold text-lg flex-shrink-0">→</span>
                <div>
                  <p className="font-semibold text-sm mb-1">Safety First</p>
                  <p className="text-xs opacity-80">Task-agnostic monitoring</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#99ff99] font-bold text-lg flex-shrink-0">→</span>
                <div>
                  <p className="font-semibold text-sm mb-1">Assistive Robots</p>
                  <p className="text-xs opacity-80">Real-world applications</p>
                </div>
              </li>
            </ul>
            <Link
              href="/research"
              className="block mt-8 bg-[#cc0000] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#b30000] transition text-center text-sm"
            >
              Explore All Research
            </Link>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-gray-50 border-t-4 border-[#cc0000]">
        <div className="container py-16">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold text-[#1a3a52] mb-6">About CARL Lab</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              The Cognitive Assistive Robotics Lab at the University of New Hampshire develops learning and perception algorithms that enable robots to understand human tasks, learn from demonstrations, and execute complex manipulation and assistance behaviors in real-world environments.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border-l-4 border-[#cc0000] pl-6">
                <h3 className="font-bold text-[#1a3a52] mb-3 text-lg">Learning Algorithms</h3>
                <p className="text-sm text-gray-700">Temporal feature extraction, policy learning, and trajectory learning from human demonstrations</p>
              </div>
              <div className="border-l-4 border-[#cc0000] pl-6">
                <h3 className="font-bold text-[#1a3a52] mb-3 text-lg">Safe Deployment</h3>
                <p className="text-sm text-gray-700">Safety monitoring frameworks and verification for robust real-world deployment</p>
              </div>
              <div className="border-l-4 border-[#cc0000] pl-6">
                <h3 className="font-bold text-[#1a3a52] mb-3 text-lg">Assistive Applications</h3>
                <p className="text-sm text-gray-700">Dementia care, home rehabilitation, and human-robot collaboration systems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
