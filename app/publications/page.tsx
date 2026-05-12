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
        <h2 className="text-3xl font-bold text-[#1a3a52] mb-8">Research Papers</h2>
        <div className="space-y-4 max-w-4xl mb-16">
          {publications.map((pub, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-lg p-5 hover:border-[#cc0000] transition">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h3 className="text-base font-semibold text-[#1a3a52] flex-1">
                  {pub.arxiv ? (
                    <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#cc0000] transition">
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>
                <span className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">{pub.date}</span>
              </div>
              <p className="text-sm text-gray-700 mb-2">{pub.authors}</p>
              <p className="text-xs text-gray-600 font-medium mb-3">{pub.conference}</p>
              <div className="flex gap-3 flex-wrap text-xs">
                {pub.arxiv && (
                  <>
                    <a href={`https://arxiv.org/abs/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000] transition">
                      arXiv:{pub.arxiv}
                    </a>
                    <span className="text-gray-400">|</span>
                    <a href={`https://arxiv.org/pdf/${pub.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000] transition">
                      PDF
                    </a>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t-2 border-[#cc0000] pt-12">
          <h2 className="text-3xl font-bold text-[#1a3a52] mb-8">Video Demonstrations & Presentations</h2>

          <div className="bg-gradient-to-r from-blue-50 to-red-50 border-2 border-[#2c5aa0] rounded-lg p-8 max-w-4xl">
            <p className="text-gray-700 mb-4">
              Our research includes demonstrations of robot learning algorithms on real robotic platforms. For videos of our robots in action:
            </p>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex gap-3">
                <span className="text-[#cc0000] font-bold">→</span>
                <span><strong>CARL Lab YouTube Channel:</strong> Videos of robot demonstrations and learning tasks</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#cc0000] font-bold">→</span>
                <span><strong>Conference Presentations:</strong> Videos from ICRA, IROS, HRI, and NeurIPS will be available as papers are presented</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#cc0000] font-bold">→</span>
                <span><strong>Research Platforms:</strong> Demonstrations on Spot, Stretch, Franka, YuMi, and other robots in the lab</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#cc0000] font-bold">→</span>
                <span><strong>Supplementary Materials:</strong> Check arXiv paper pages for supplementary videos and additional results</span>
              </li>
            </ul>
            <p className="text-sm text-gray-600 mt-6">
              For latest video updates and demonstrations, contact <a href="mailto:carl@cs.unh.edu" className="text-[#2c5aa0] hover:text-[#cc0000]">carl@cs.unh.edu</a>
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] mb-3">Featured Robots</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Boston Dynamics Spot</li>
                <li>• Hello Robot Stretch 3</li>
                <li>• Franka Research 3 (FR3)</li>
                <li>• ABB YuMi</li>
                <li>• Unitree Go1</li>
              </ul>
            </div>
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] mb-3">Related Resources</h3>
              <ul className="text-sm space-y-2">
                <li><a href="https://robotsforaging.cs.unh.edu/" target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000]">Robots for Foraging Project</a></li>
                <li><a href="https://scholar.google.com/citations?user=YP9KtBQAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000]">Momotaz Begum Google Scholar</a></li>
                <li><a href="https://arxiv.org/list/cs.RO/recent" target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000]">Robotics on arXiv</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
