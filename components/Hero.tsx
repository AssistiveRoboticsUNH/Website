import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-32">
      <div className="container-xl">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Cognitive Assistive Robotics Lab</h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            Designing innovative learning and perception algorithms for robots to enable seamless human-robot interactions in assistive applications.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/research" className="btn-primary">
              Explore Our Research
            </Link>
            <Link href="/publications" className="btn-secondary">
              View Publications
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="font-bold text-lg mb-2">Robot Manipulation</h3>
            <p className="text-gray-300">Learning robust control policies for complex manipulation tasks</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20">
            <div className="text-3xl mb-3">👁️</div>
            <h3 className="font-bold text-lg mb-2">Visuomotor Learning</h3>
            <p className="text-gray-300">Vision-based policies that learn from demonstrations</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20">
            <div className="text-3xl mb-3">🛡️</div>
            <h3 className="font-bold text-lg mb-2">Safety Assurance</h3>
            <p className="text-gray-300">Ensuring safe deployment in real-world applications</p>
          </div>
        </div>
      </div>
    </section>
  );
}
