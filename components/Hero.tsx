import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="relative h-96 md:h-[500px] w-full">
        <Image
          src="/lab-hero.jpg"
          alt="CARL Lab"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">CARL Lab</h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto">
              Cognitive Assistive Robotics Lab
            </p>
          </div>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="text-lg text-gray-700 mb-8">
            We are a group of people interested in designing innovative learning and perception algorithms for robots to ensure seamless human-robot interactions in assistive applications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Learning Algorithms</h3>
              <p className="text-sm text-gray-700">Developing methods for robots to learn from human demonstrations and video</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Assistive Applications</h3>
              <p className="text-sm text-gray-700">Enabling human-robot collaboration for real-world assistance tasks</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Robotics Platforms</h3>
              <p className="text-sm text-gray-700">Multi-platform research with Spot, Stretch, Franka, and more</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
