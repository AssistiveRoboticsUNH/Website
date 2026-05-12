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

      <section className="bg-white border-t-4 border-[#cc0000]">
        <div className="container py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#1a3a52] mb-6">Dementia Care Robot Project</h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                One of our flagship projects develops an autonomous robot to assist older adults with dementia aging in place. Funded by a $2.8M National Institute on Aging grant, this system uses AI planning to generate personalized care protocols.
              </p>
              <p className="text-gray-700 mb-8">
                The multidisciplinary team collaborates across computer science, occupational therapy, nursing, and kinesiology to create meaningful human-robot interactions.
              </p>
              <Link
                href="/projects"
                className="inline-block bg-[#cc0000] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#b30000] transition text-lg"
              >
                View All Projects →
              </Link>
            </div>
            <div className="relative h-72 md:h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/robot-dementia.jpg"
                alt="Dementia Care Robot"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-12">Latest Publications</h2>
          <div className="space-y-5 max-w-4xl mb-8">
            {publications.map((pub) => (
              <div key={pub.arxiv} className="bg-white p-6 rounded-lg border-l-4 border-[#cc0000] hover:shadow-md transition">
                <h3 className="text-lg font-semibold text-[#1a3a52] mb-2">
                  <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#cc0000] transition">
                    {pub.title}
                  </a>
                </h3>
                <p className="text-sm text-gray-600 mb-3">{pub.authors}</p>
                <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000] text-sm font-medium">
                  Read on arXiv →
                </a>
              </div>
            ))}
          </div>
          <Link href="/publications" className="inline-block bg-[#1a3a52] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#0f2639] transition">
            View All Publications
          </Link>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <h2 className="text-4xl font-bold text-[#1a3a52] mb-12">Research Focus</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-[#cc0000] transition">
            <h3 className="font-bold text-[#1a3a52] mb-3 text-lg">Learning from Demonstration</h3>
            <p className="text-gray-700">
              Developing algorithms for robots to learn complex tasks by observing and analyzing human demonstrations
            </p>
          </div>
          <div className="p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-[#cc0000] transition">
            <h3 className="font-bold text-[#1a3a52] mb-3 text-lg">Temporal Feature Learning</h3>
            <p className="text-gray-700">
              Understanding relationships between spatial features across time to comprehend sequential human tasks
            </p>
          </div>
          <div className="p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-[#cc0000] transition">
            <h3 className="font-bold text-[#1a3a52] mb-3 text-lg">Safe Deployment</h3>
            <p className="text-gray-700">
              Ensuring learned policies operate safely with verification and monitoring frameworks in real-world settings
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
