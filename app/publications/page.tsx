const publications = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Riad Ahmed, Sujosh Nag, Moniruzzaman Akash, Mostafa Hussein, Momotaz Begum',
    venue: 'arXiv:2605.08511 [cs.RO]',
    date: 'May 2026',
    arxiv: '2605.08511',
    abstract: 'Flow matching policies learn continuous velocity fields that transport noise to actions, enabling fast deterministic inference for robot manipulation. However, standard training optimizes a pointwise velocity objective while inference requires numerical integration of that field -- a mismatch that causes compounding trajectory errors. We propose four complementary remedies: auxiliary rectified flow velocity regression, multi-step trajectory consistency supervision, velocity field regularization, and higher-order integration schemes.',
    tags: ['Flow Matching', 'Visuomotor Policy', 'Robot Manipulation'],
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Riad Ahmed, Moniruzzaman Akash, Momotaz Begum',
    venue: 'arXiv:2605.01201 [cs.RO]',
    date: 'May 2026',
    arxiv: '2605.01201',
    abstract: 'Task success has historically been the primary measure of policy performance in imitation learning research. This strictly limits applications in field robotics where safety assurance, in addition to task-success, is of paramount importance. We develop frameworks to ensure visuomotor policies can identify unsafe conditions and defer decisions to human operators.',
    tags: ['Safety', 'Imitation Learning', 'Field Robotics'],
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Riad Ahmed, Momotaz Begum',
    venue: 'arXiv:2605.01195 [cs.RO]',
    date: 'May 2026',
    arxiv: '2605.01195',
    abstract: 'Recent imitation learning algorithms such as flow-matching and diffusion policies demonstrate remarkable performance in learning complex manipulation tasks. However, these policies often fail due to extreme sensitivity to initial conditions and irreducible approximation errors that lead to compounding drift. We develop task-agnostic safety monitoring methods that enable safe deployment of learned policies.',
    tags: ['Safety Monitoring', 'Imitation Learning', 'Policy Verification'],
  },
];

export default function Publications() {
  return (
    <>
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container-xl">
          <h1 className="text-5xl font-bold mb-4">Publications</h1>
          <p className="text-xl text-gray-300">Latest research from the CARL Lab</p>
        </div>
      </div>

      <div className="container-xl py-20">
        <div className="space-y-8">
          {publications.map((pub) => (
            <article
              key={pub.arxiv}
              className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{pub.title}</h2>
                  <p className="text-gray-600">{pub.authors}</p>
                </div>
                <span className="text-sm text-gray-500 whitespace-nowrap">{pub.date}</span>
              </div>

              <p className="text-gray-500 text-sm mb-4">{pub.venue}</p>

              <p className="text-gray-700 mb-4 leading-relaxed">{pub.abstract}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {pub.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 items-center">
                <a
                  href={`https://arxiv.org/abs/${pub.arxiv}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  View on arXiv
                </a>
                <span className="text-gray-300">|</span>
                <a
                  href={`https://arxiv.org/pdf/${pub.arxiv}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  PDF
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 border border-blue-200 rounded-lg p-8 max-w-3xl mx-auto text-center">
          <h3 className="font-bold text-lg mb-3">Stay Updated</h3>
          <p className="text-gray-700 mb-4">
            Subscribe to our <a href="#" className="text-blue-600 hover:text-blue-800">RSS feed</a> to receive updates on new publications and research announcements.
          </p>
        </div>
      </div>
    </>
  );
}
