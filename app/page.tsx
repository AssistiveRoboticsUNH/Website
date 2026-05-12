import Hero from '@/components/Hero';
import Link from 'next/link';
import Image from 'next/image';

const publications = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Ahmed, Nag, Akash, Hussein, Begum',
    arxiv: '2605.08511',
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Ahmed, Akash, Begum',
    arxiv: '2605.01201',
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Ahmed, Begum',
    arxiv: '2605.01195',
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-4">Featured Project: Dementia Care Robot</h2>
            <p className="text-gray-700 mb-4">
              One of our major initiatives is developing an autonomous mobile robot to assist older adults with dementia aging in place. Using AI planning and real-time sensor inputs, our robot generates personalized care plans and provides socially assistive interactions.
            </p>
            <p className="text-gray-700 mb-6">
              This multidisciplinary project collaborates with experts in occupational therapy and kinesiology to create meaningful human-robot interactions that improve quality of life.
            </p>
            <Link href="/projects" className="text-blue-700 hover:underline font-medium">
              Learn more about our projects →
            </Link>
          </div>
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden bg-gray-100">
            <Image
              src="/robot-dementia.jpg"
              alt="Care Robot for Dementia Assistance"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Recent Research</h2>
          <div className="space-y-6 max-w-4xl">
            {publications.map((pub) => (
              <div key={pub.arxiv} className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 transition">
                    {pub.title}
                  </a>
                </h3>
                <p className="text-sm text-gray-600 mb-3">{pub.authors}</p>
                <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 text-sm hover:underline">
                  arXiv:{pub.arxiv}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/publications" className="text-blue-700 hover:underline font-medium">
              View all publications →
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="text-3xl font-bold mb-8">Our Focus Areas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Temporal Feature Learning</h3>
            <p className="text-gray-700 text-sm">
              Understanding relationships between spatial features across time to comprehend sequential tasks from video demonstrations
            </p>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Policy Learning</h3>
            <p className="text-gray-700 text-sm">
              Learning high-level task policies from demonstrations using hierarchical approaches and stochastic policy methods
            </p>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Assistive Applications</h3>
            <p className="text-gray-700 text-sm">
              Developing robots for home-based neurorehabilitation, dementia care, and human assistance in daily tasks
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
