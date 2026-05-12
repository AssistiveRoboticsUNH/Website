const publications = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Ahmed, Nag, Akash, Hussein, Begum',
    arxiv: '2605.08511',
    date: '2026',
    conference: 'arXiv',
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Ahmed, Akash, Begum',
    arxiv: '2605.01201',
    date: '2026',
    conference: 'arXiv',
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Ahmed, Begum',
    arxiv: '2605.01195',
    date: '2026',
    conference: 'arXiv',
  },
  {
    title: 'Robust Behavior Cloning with Adversarial Demonstration Detection',
    authors: 'Hussein, Begum',
    conference: 'IROS 2021',
    date: '2021',
  },
  {
    title: 'Robust Maximum Entropy Behavior Cloning',
    authors: 'Hussein, Begum',
    conference: 'NeurIPS 2020',
    date: '2020',
  },
  {
    title: 'Detecting Incorrect Visual Demonstrations for Improved Policy Learning',
    authors: 'Hussein, Begum',
    conference: 'CoRL 2022',
    date: '2022',
  },
  {
    title: 'Self-Supervised Visual Motor Skills Via Neural Radiance Fields',
    authors: 'Gesel, Begum',
    conference: 'IROS 2023',
    date: '2023',
  },
  {
    title: 'Learning to Optimize Control Policies from Human Demonstration',
    authors: 'Gesel, Begum',
    conference: 'IROS 2021',
    date: '2021',
  },
  {
    title: 'Learning Adaptive Human Motion via Phase Space Analysis',
    authors: 'Gesel, Begum',
    conference: 'IROS 2020',
    date: '2020',
  },
  {
    title: 'Learning Motion Trajectories from Phase Space Analysis',
    authors: 'Gesel, Begum',
    conference: 'ICRA 2019',
    date: '2019',
  },
  {
    title: 'Deep Reinforcement Learning of Abstract Reasoning from Demonstration',
    authors: 'Clark-Turner, Begum',
    conference: 'HRI 2018',
    date: '2018',
  },
  {
    title: 'Deep Recurrent Q-Learning of Behavioral Intervention Delivery',
    authors: 'Clark-Turner, Begum',
    conference: 'ROMAN 2017',
    date: '2017',
  },
  {
    title: 'Inverse Reinforcement Learning of Interaction Dynamics from Demonstrations',
    authors: 'Hussein, Begum',
    conference: 'ICRA 2019',
    date: '2019',
  },
  {
    title: 'Leveraging Temporal Reasoning for Policy Selection',
    authors: 'Carpio, Clark-Turner, Begum',
    conference: 'ICRA 2019',
    date: '2019',
  },
  {
    title: 'Learning Sequential Human-Robot Interaction Tasks from Demonstrations',
    authors: 'Carpio, Clark-Turner, Begum',
    conference: 'RoMan 2019',
    date: '2019',
  },
  {
    title: 'Learning-based Agent for Home Neurorehabilitation',
    authors: 'Clark-Turner, Begum',
    conference: 'ICORR 2017',
    date: '2017',
  },
  {
    title: 'Caregiver Perspectives on Smart Home-Based Socially Assistive Robot',
    authors: 'Gu, Arthanat, LaRoche, Begum',
    conference: 'Disability and Rehabilitation 2020',
    date: '2020',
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
        <div className="space-y-4 max-w-4xl">
          {publications.map((pub, idx) => (
            <div key={idx} className="border-b border-gray-200 pb-4">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h3 className="text-base font-semibold text-gray-900 flex-1">
                  {pub.arxiv ? (
                    <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 transition">
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>
                <span className="text-xs text-gray-500 whitespace-nowrap">{pub.date}</span>
              </div>
              <p className="text-sm text-gray-700 mb-2">{pub.authors}</p>
              <p className="text-xs text-gray-600 mb-2">{pub.conference}</p>
              {pub.arxiv && (
                <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 text-xs hover:underline">
                  arXiv:{pub.arxiv}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
