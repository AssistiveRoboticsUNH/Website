const publications = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Riad Ahmed, Sujosh Nag, Moniruzzaman Akash, Mostafa Hussein, Momotaz Begum',
    arxiv: '2605.08511',
    date: 'May 2026',
    tags: ['Flow Matching', 'Visuomotor Policies'],
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Riad Ahmed, Moniruzzaman Akash, Momotaz Begum',
    arxiv: '2605.01201',
    date: 'May 2026',
    tags: ['Safety', 'Imitation Learning'],
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Riad Ahmed, Momotaz Begum',
    arxiv: '2605.01195',
    date: 'May 2026',
    tags: ['Safety Monitoring', 'Imitation Learning'],
  },
];

export default function PublicationPreview() {
  return (
    <div className="space-y-6">
      {publications.map((pub) => (
        <div key={pub.arxiv} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
          <h3 className="text-lg font-bold text-gray-900 mb-2">{pub.title}</h3>
          <p className="text-gray-600 text-sm mb-3">{pub.authors}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {pub.tags.map((tag) => (
              <span key={tag} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-500 text-sm">{pub.date}</p>
            <a
              href={`https://arxiv.org/abs/${pub.arxiv}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              arXiv:{pub.arxiv} →
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
