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

      <section className="bg-white">
        <div className="container py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-lg group hover:shadow-2xl transition-all">
              <Image
                src="/robot-dementia.jpg"
                alt="Dementia Care Robot"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                unoptimized
              />
            </div>
            <div>
              <div className="text-[#cc0000] font-semibold text-sm tracking-wide uppercase mb-3">Featured Project</div>
              <h2 className="text-4xl font-bold text-[#1a3a52] mb-6">Dementia Care Robot</h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                One of our flagship projects develops an autonomous robot to assist older adults with dementia aging in place. Funded by a $2.8M National Institute on Aging grant, this system uses AI planning to generate personalized care protocols.
              </p>
              <p className="text-gray-700 mb-8">
                The multidisciplinary team collaborates across computer science, occupational therapy, nursing, and kinesiology to create meaningful human-robot interactions.
              </p>
              <Link
                href="/projects"
                className="inline-block bg-[#cc0000] text-white font-bold py-4 px-8 rounded-lg hover:bg-[#b30000] transition text-lg shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
              >
                View All Projects →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-12">Latest Publications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mb-12">
            {publications.map((pub) => (
              <div key={pub.arxiv} className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition-all flex flex-col cursor-pointer">
                <div className="h-32 bg-gradient-to-br from-[#1a3a52] to-[#2c5aa0] flex items-center justify-center p-4 group-hover:from-[#cc0000] group-hover:to-[#b30000] transition-all">
                  <div className="text-white text-center">
                    <div className="text-2xl font-bold mb-1 group-hover:scale-110 transition-transform">{pub.arxiv ? pub.arxiv.substring(0, 4) : pub.date}</div>
                    <div className="text-xs opacity-80">{pub.arxiv ? 'arXiv' : pub.conference}</div>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-base font-bold text-[#1a3a52] mb-3 line-clamp-3 group-hover:text-[#cc0000] transition-colors">
                    <a href={pub.arxiv ? `https://arxiv.org/abs/${pub.arxiv}` : '#'} target="_blank" rel="noopener noreferrer">
                      {pub.title}
                    </a>
                  </h3>
                  <p className="text-xs text-gray-600 mb-4 flex-grow">{pub.authors}</p>
                  <a href={pub.arxiv ? `https://arxiv.org/abs/${pub.arxiv}` : '#'} target="_blank" rel="noopener noreferrer" className="text-[#cc0000] hover:text-[#1a3a52] text-sm font-semibold transition group-hover:scale-105">
                    Read Paper →
                  </a>
                </div>
              </div>
            ))}
          </div>
          <Link href="/publications" className="inline-block bg-[#1a3a52] text-white font-bold py-4 px-8 rounded-lg hover:bg-[#0f2639] transition text-lg shadow-md hover:shadow-lg">
            View All Publications →
          </Link>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Research Focus</h2>
          <p className="text-lg text-gray-700 max-w-2xl">Our research bridges learning algorithms, real-world robotics, and practical applications in assistive systems.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all overflow-hidden cursor-pointer">
            <div className="h-2 bg-[#cc0000] group-hover:h-4 transition-all"></div>
            <div className="p-6">
              <div className="text-4xl font-bold text-[#cc0000] mb-4 group-hover:scale-110 transition-transform">01</div>
              <h3 className="font-bold text-[#1a3a52] mb-3 text-lg group-hover:text-[#cc0000] transition-colors">Learning from Demonstration</h3>
              <p className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors">
                Developing algorithms for robots to learn complex tasks by observing and analyzing human demonstrations
              </p>
            </div>
          </div>
          <div className="group bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all overflow-hidden cursor-pointer">
            <div className="h-2 bg-[#cc0000] group-hover:h-4 transition-all"></div>
            <div className="p-6">
              <div className="text-4xl font-bold text-[#cc0000] mb-4 group-hover:scale-110 transition-transform">02</div>
              <h3 className="font-bold text-[#1a3a52] mb-3 text-lg group-hover:text-[#cc0000] transition-colors">Temporal Feature Learning</h3>
              <p className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors">
                Understanding relationships between spatial features across time to comprehend sequential human tasks
              </p>
            </div>
          </div>
          <div className="group bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all overflow-hidden cursor-pointer">
            <div className="h-2 bg-[#cc0000] group-hover:h-4 transition-all"></div>
            <div className="p-6">
              <div className="text-4xl font-bold text-[#cc0000] mb-4 group-hover:scale-110 transition-transform">03</div>
              <h3 className="font-bold text-[#1a3a52] mb-3 text-lg group-hover:text-[#cc0000] transition-colors">Safe Deployment</h3>
              <p className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors">
                Ensuring learned policies operate safely with verification and monitoring frameworks in real-world settings
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
