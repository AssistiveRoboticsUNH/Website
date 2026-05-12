import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-white">
      {/* Hero with minimal design */}
      <div className="container py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1a3a52] mb-6 leading-tight">
            Cognitive Assistive Robotics Lab
          </h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl">
            Developing learning and perception algorithms for robots to enable safe, effective human-robot interaction in assistive applications.
          </p>

          {/* Large, prominent buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Link
              href="/projects"
              className="inline-block bg-[#cc0000] text-white font-bold py-5 px-10 rounded-lg hover:bg-[#b30000] transition text-lg shadow-lg hover:shadow-xl hover:scale-105"
            >
              View Projects
            </Link>
            <Link
              href="/research"
              className="inline-block bg-[#1a3a52] text-white font-bold py-5 px-10 rounded-lg hover:bg-[#0f2639] transition text-lg shadow-lg hover:shadow-xl hover:scale-105"
            >
              Our Research
            </Link>
            <Link
              href="/publications"
              className="inline-block border-2 border-[#1a3a52] text-[#1a3a52] font-bold py-5 px-10 rounded-lg hover:bg-[#1a3a52] hover:text-white transition text-lg shadow-md hover:shadow-lg hover:scale-105"
            >
              Publications
            </Link>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-8 py-8 border-t border-gray-200">
            <div>
              <div className="text-3xl font-bold text-[#cc0000]">17</div>
              <p className="text-gray-600 text-sm">Publications</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#cc0000]">9</div>
              <p className="text-gray-600 text-sm">Active Projects</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#cc0000]">6+</div>
              <p className="text-gray-600 text-sm">Robot Platforms</p>
            </div>
          </div>
        </div>
      </div>

      {/* About section */}
      <div className="bg-gray-50 border-t-4 border-[#cc0000]">
        <div className="container py-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#1a3a52] mb-6">About CARL Lab</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              The Cognitive Assistive Robotics Lab develops learning and perception algorithms that enable robots to understand human tasks, learn from demonstrations, and execute complex manipulation and assistance behaviors in real-world environments.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-[#1a3a52] mb-3">Learning Algorithms</h3>
                <p className="text-sm text-gray-700">Temporal feature extraction, policy learning, and trajectory learning from human demonstrations</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1a3a52] mb-3">Safe Deployment</h3>
                <p className="text-sm text-gray-700">Safety monitoring frameworks and verification for robust real-world deployment</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1a3a52] mb-3">Assistive Applications</h3>
                <p className="text-sm text-gray-700">Dementia care, home rehabilitation, and human-robot collaboration systems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
