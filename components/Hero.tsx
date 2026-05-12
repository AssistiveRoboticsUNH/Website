import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-gray-200">
      <div className="container">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Cognitive Assistive Robotics Lab
          </h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Research in learning-based robot control, visuomotor policies, and safe deployment of manipulation systems.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/research" className="btn-primary">
              Research
            </Link>
            <Link href="/publications" className="btn-secondary">
              Publications
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-200">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Flow Matching</h3>
            <p className="text-sm text-gray-700">Continuous generative models for robust trajectory learning and control</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Safety Monitoring</h3>
            <p className="text-sm text-gray-700">Task-agnostic frameworks for verifying policy safety in real-world deployment</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Visuomotor Control</h3>
            <p className="text-sm text-gray-700">Vision-based policies learned from human demonstrations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
