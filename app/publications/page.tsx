const publications = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Ahmed, Nag, Akash, Hussein, Begum',
    arxiv: '2605.08511',
    date: 'May 2026',
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Ahmed, Akash, Begum',
    arxiv: '2605.01201',
    date: 'May 2026',
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Ahmed, Begum',
    arxiv: '2605.01195',
    date: 'May 2026',
  },
];

export default function Publications() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Publications</h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="space-y-6 max-w-3xl">
          {publications.map((pub) => (
            <div key={pub.arxiv} className="border-b border-gray-200 pb-6">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 transition">
                    {pub.title}
                  </a>
                </h3>
                <span className="text-sm text-gray-500 whitespace-nowrap">{pub.date}</span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{pub.authors}</p>
              <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 text-sm hover:underline">
                arXiv:{pub.arxiv}
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
