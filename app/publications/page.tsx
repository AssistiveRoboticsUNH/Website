'use client';

import { useState } from 'react';
import Link from 'next/link';

const publications = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Ahmed, Nag, Akash, Hussein, Begum',
    arxiv: '2605.08511',
    date: '2026',
    conference: 'arXiv',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Flow matching policies for robot manipulation with trajectory consistency.',
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Ahmed, Akash, Begum',
    arxiv: '2605.01201',
    date: '2026',
    conference: 'arXiv',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Safety monitoring for imitation learning policies in robotic systems.',
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Ahmed, Begum',
    arxiv: '2605.01195',
    date: '2026',
    conference: 'arXiv',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Task-agnostic framework for safety monitoring across different robot platforms.',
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

interface PublicationCardProps {
  pub: (typeof publications)[0];
}

function PublicationCard({ pub }: PublicationCardProps) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition border-l-4 border-[#cc0000]">
      <div className="h-32 bg-gradient-to-br from-[#1a3a52] to-[#2c5aa0] flex items-center justify-center p-4">
        <div className="text-white text-center">
          <div className="text-2xl font-bold mb-1">{pub.arxiv ? pub.arxiv.substring(0, 4) : pub.date}</div>
          <div className="text-xs opacity-80">{pub.arxiv ? 'arXiv' : pub.conference}</div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-base font-bold text-[#1a3a52] mb-3 line-clamp-3 leading-tight">
          <a
            href={pub.arxiv ? `https://arxiv.org/abs/${pub.arxiv}` : '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#cc0000] transition"
          >
            {pub.title}
          </a>
        </h3>

        {pub.description && (
          <p className="text-xs text-gray-600 mb-3 italic">{pub.description}</p>
        )}

        <p className="text-xs text-gray-600 mb-4">{pub.authors}</p>

        <div className="flex gap-2 flex-wrap mb-4">
          {pub.arxiv && (
            <>
              <a
                href={`https://arxiv.org/abs/${pub.arxiv}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2c5aa0] hover:text-[#cc0000] text-xs font-semibold transition"
              >
                arXiv:{pub.arxiv}
              </a>
              <span className="text-gray-400">|</span>
              <a
                href={`https://arxiv.org/pdf/${pub.arxiv}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2c5aa0] hover:text-[#cc0000] text-xs font-semibold transition"
              >
                PDF
              </a>
            </>
          )}
        </div>

        {pub.videoUrl && (
          <button
            onClick={() => setShowVideo(!showVideo)}
            className="w-full bg-[#cc0000] text-white font-bold py-2 px-3 rounded hover:bg-[#b30000] transition text-sm active:scale-95"
          >
            {showVideo ? '✕ Hide Video' : '▶ View Demo'}
          </button>
        )}
      </div>

      {showVideo && pub.videoUrl && (
        <div className="bg-gray-50 p-4 border-t border-gray-200">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src={pub.videoUrl}
              title={pub.title}
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>
          </div>
          <p className="text-xs text-gray-600 mt-4">
            Video demonstration and supplementary materials for this paper.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Publications() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Publications & Papers</h1>
        </div>
      </div>

      <div className="relative h-48 md:h-64 w-full bg-gradient-to-r from-[#1a3a52] to-[#2c5aa0] overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="container py-16">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Research Papers</h2>
          <p className="text-lg text-gray-700 max-w-3xl">
            Our research includes peer-reviewed publications from leading conferences and journals. Click <strong>View Demo</strong> to see video demonstrations and supplementary materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {publications.map((pub, idx) => (
            <PublicationCard key={idx} pub={pub} />
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-red-50 border-2 border-[#2c5aa0] rounded-lg p-8 max-w-4xl mb-16">
          <h3 className="font-bold text-lg text-[#1a3a52] mb-4">Video Demonstrations</h3>
          <p className="text-gray-700 mb-4">
            Many of our papers include video demonstrations of robot learning algorithms on real robotic platforms. Click on papers above to view supplementary videos.
          </p>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex gap-3">
              <span className="text-[#cc0000] font-bold text-lg">→</span>
              <span><strong>Interactive Videos:</strong> Click "View Demo" on any paper card to see embedded demonstration videos</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#cc0000] font-bold text-lg">→</span>
              <span><strong>Supplementary Materials:</strong> Check arXiv paper pages for additional results and videos</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#cc0000] font-bold text-lg">→</span>
              <span><strong>Robot Platforms:</strong> Demonstrations on Spot, Stretch, Franka, YuMi, and other robots</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#cc0000] font-bold text-lg">→</span>
              <span><strong>Research Updates:</strong> Contact <a href="mailto:carl@cs.unh.edu" className="text-[#2c5aa0] hover:text-[#cc0000] font-semibold">carl@cs.unh.edu</a> for the latest demonstrations</span>
            </li>
          </ul>
        </div>

        <div className="border-t-2 border-[#cc0000] pt-12">
          <h2 className="text-3xl font-bold text-[#1a3a52] mb-8">Featured Robots & Resources</h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            <div className="border-l-4 border-[#cc0000] pl-6">
              <h3 className="font-bold text-[#1a3a52] mb-3">Robotic Platforms</h3>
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
                <li>
                  <a href="https://robotsforaging.cs.unh.edu/" target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000]">
                    Robots for Foraging Project
                  </a>
                </li>
                <li>
                  <a href="https://scholar.google.com/citations?user=YP9KtBQAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000]">
                    Momotaz Begum Google Scholar
                  </a>
                </li>
                <li>
                  <a href="https://arxiv.org/list/cs.RO/recent" target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000]">
                    Robotics on arXiv
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
