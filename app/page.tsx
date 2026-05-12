import Hero from '@/components/Hero';
import Link from 'next/link';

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
        <h2 className="text-3xl font-bold mb-8">Latest Publications</h2>
        <div className="space-y-6">
          {publications.map((pub) => (
            <div key={pub.arxiv} className="border-b border-gray-200 pb-6">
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
      </section>
    </>
  );
}
