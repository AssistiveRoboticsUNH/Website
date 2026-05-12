import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="relative h-96 md:h-[480px] w-full">
        <Image
          src="/lab-hero.jpg"
          alt="CARL Lab"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50"></div>
        <div className="absolute inset-0 flex flex-col items-start justify-center">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-3">
                Cognitive Assistive Robotics Lab
              </h1>
              <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
                Advancing robot learning and perception for safe, seamless human-robot interaction in assistive applications.
              </p>
              <div className="flex gap-4">
                <Link href="/projects" className="btn-secondary">
                  Our Projects
                </Link>
                <Link href="/research" className="btn-outline">
                  Research
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-16 md:py-20">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl font-bold text-[#1a3a52] mb-4">About the Lab</h2>
          <p className="text-base text-gray-700 leading-relaxed">
            CARL Lab develops learning and perception algorithms that enable robots to understand human tasks, learn from demonstrations, and execute complex manipulation and assistance behaviors. We focus on creating safe, robust systems for real-world assistive applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-l-4 border-[#cc0000] pl-6">
            <h3 className="font-bold text-[#1a3a52] mb-2">Temporal Feature Learning</h3>
            <p className="text-sm text-gray-700">Understanding relationships between spatial features across time from video demonstrations</p>
          </div>
          <div className="border-l-4 border-[#cc0000] pl-6">
            <h3 className="font-bold text-[#1a3a52] mb-2">Policy Learning</h3>
            <p className="text-sm text-gray-700">Learning high-level task policies from human demonstrations using hierarchical approaches</p>
          </div>
          <div className="border-l-4 border-[#cc0000] pl-6">
            <h3 className="font-bold text-[#1a3a52] mb-2">Safe Deployment</h3>
            <p className="text-sm text-gray-700">Ensuring learned policies operate safely with verification and monitoring frameworks</p>
          </div>
        </div>
      </div>
    </section>
  );
}
