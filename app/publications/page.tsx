'use client';

import { useState } from 'react';

interface Paper {
  title: string;
  authors: string;
  conference: string;
  date: string;
  arxiv?: string;
  videoUrl?: string;
  tags?: string[];
}

const publications: Paper[] = [
  {
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Riad Ahmed, Sujosh Nag, Moniruzzaman Akash, Mostafa Hussein, Momotaz Begum',
    conference: 'arXiv',
    date: '2025',
    arxiv: '2605.08511',
    tags: ['Flow Matching', 'Visuomotor', 'Manipulation'],
  },
  {
    title: 'To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations',
    authors: 'Riad Ahmed, Moniruzzaman Akash, Momotaz Begum',
    conference: 'arXiv',
    date: '2025',
    arxiv: '2605.01201',
    tags: ['Safety', 'Imitation Learning'],
  },
  {
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies',
    authors: 'Riad Ahmed, Momotaz Begum',
    conference: 'arXiv',
    date: '2025',
    arxiv: '2605.01195',
    tags: ['Safety', 'Task-Agnostic'],
  },
  {
    title: 'Robust Behavior Cloning with Adversarial Demonstration Detection',
    authors: 'Mostafa Hussein, Momotaz Begum',
    conference: 'IROS 2021',
    date: '2021',
    tags: ['Behavior Cloning'],
  },
  {
    title: 'Robust Maximum Entropy Behavior Cloning',
    authors: 'Mostafa Hussein, Momotaz Begum',
    conference: 'NeurIPS 2020',
    date: '2020',
    tags: ['Behavior Cloning'],
  },
  {
    title: 'Detecting Incorrect Visual Demonstrations for Improved Policy Learning',
    authors: 'Mostafa Hussein, Momotaz Begum',
    conference: 'CoRL 2022',
    date: '2022',
    tags: ['Demonstrations'],
  },
  {
    title: 'Self-Supervised Visual Motor Skills Via Neural Radiance Fields',
    authors: 'Paul Gesel, Momotaz Begum',
    conference: 'IROS 2023',
    date: '2023',
    tags: ['NeRF', 'Visuomotor'],
  },
  {
    title: 'Learning to Optimize Control Policies from Human Demonstration',
    authors: 'Paul Gesel, Momotaz Begum',
    conference: 'IROS 2021',
    date: '2021',
    tags: ['Policy Learning'],
  },
  {
    title: 'Learning Adaptive Human Motion via Phase Space Analysis',
    authors: 'Paul Gesel, Momotaz Begum',
    conference: 'IROS 2020',
    date: '2020',
    tags: ['Motion Learning'],
  },
  {
    title: 'Learning Motion Trajectories from Phase Space Analysis',
    authors: 'Paul Gesel, Momotaz Begum',
    conference: 'ICRA 2019',
    date: '2019',
    tags: ['Trajectory Learning'],
  },
  {
    title: 'Deep Reinforcement Learning of Abstract Reasoning from Demonstration',
    authors: 'Madison Clark-Turner, Momotaz Begum',
    conference: 'HRI 2018',
    date: '2018',
    tags: ['Reinforcement Learning'],
  },
  {
    title: 'Deep Recurrent Q-Learning of Behavioral Intervention Delivery',
    authors: 'Madison Clark-Turner, Momotaz Begum',
    conference: 'ROMAN 2017',
    date: '2017',
    tags: ['Reinforcement Learning', 'HRI'],
  },
  {
    title: 'Inverse Reinforcement Learning of Interaction Dynamics from Demonstrations',
    authors: 'Mostafa Hussein, Momotaz Begum',
    conference: 'ICRA 2019',
    date: '2019',
    tags: ['IRL'],
  },
  {
    title: 'Leveraging Temporal Reasoning for Policy Selection',
    authors: 'Rafael Carpio, Madison Clark-Turner, Momotaz Begum',
    conference: 'ICRA 2019',
    date: '2019',
    tags: ['Temporal Reasoning'],
  },
  {
    title: 'Learning Sequential Human-Robot Interaction Tasks from Demonstrations',
    authors: 'Rafael Carpio, Madison Clark-Turner, Momotaz Begum',
    conference: 'RoMan 2019',
    date: '2019',
    tags: ['HRI'],
  },
  {
    title: 'Learning-based Agent for Home Neurorehabilitation',
    authors: 'Madison Clark-Turner, Momotaz Begum',
    conference: 'ICORR 2017',
    date: '2017',
    tags: ['Rehabilitation', 'Assistive'],
  },
  {
    title: 'Caregiver Perspectives on Smart Home-Based Socially Assistive Robot',
    authors: 'Gu, Arthanat, LaRoche, Begum',
    conference: 'Disability and Rehabilitation 2020',
    date: '2020',
    tags: ['Assistive', 'Care'],
  },
];

function PaperRow({ paper, isSelected, onSelect }: {
  paper: Paper;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <>
      <div
        className={`group flex flex-col sm:flex-row sm:items-start gap-4 p-5 rounded-xl border transition-all duration-200 ${
          paper.videoUrl ? 'cursor-pointer' : ''
        } ${
          isSelected
            ? 'border-[#cc0000] bg-red-50/40'
            : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/60'
        }`}
        onClick={paper.videoUrl ? onSelect : undefined}
      >
        {/* Year badge */}
        <div className="flex-shrink-0 sm:w-20 flex sm:flex-col items-center sm:items-end gap-2">
          <span className={`text-xs font-bold px-2 py-1 rounded ${isSelected ? 'bg-[#cc0000] text-white' : 'bg-gray-100 text-gray-500'}`}>
            {paper.date}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap gap-1.5 mb-2">
            <span className="badge">{paper.conference}</span>
            {paper.tags?.map(t => (
              <span key={t} className="badge-navy">{t}</span>
            ))}
          </div>
          <h3 className={`text-sm font-semibold leading-snug mb-1.5 transition-colors ${isSelected ? 'text-[#cc0000]' : 'text-gray-900 group-hover:text-[#0a2240]'}`}>
            {paper.title}
          </h3>
          <p className="text-xs text-gray-500">{paper.authors}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {paper.arxiv && (
            <a
              href={`https://arxiv.org/abs/${paper.arxiv}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-semibold text-[#2c5aa0] hover:text-[#cc0000] transition-colors"
            >
              PDF
            </a>
          )}
          {paper.videoUrl && (
            <button
              onClick={onSelect}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                isSelected
                  ? 'bg-[#cc0000] text-white border-[#cc0000]'
                  : 'border-gray-300 text-gray-600 hover:border-[#cc0000] hover:text-[#cc0000]'
              }`}
            >
              {isSelected ? (
                <>
                  <span>▪</span> Close
                </>
              ) : (
                <>
                  <span>▶</span> Demo
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Inline video panel */}
      {isSelected && paper.videoUrl && (
        <div className="mx-4 mb-2 rounded-xl overflow-hidden border border-[#cc0000]/20 bg-black">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src={paper.videoUrl}
              title={paper.title}
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
          <div className="p-3 bg-gray-900">
            <p className="text-white/60 text-xs">{paper.title} — Supplementary Demo</p>
          </div>
        </div>
      )}
    </>
  );
}

export default function Publications() {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    setSelected(selected === idx ? null : idx);
  };

  return (
    <>
      {/* ── Header ── */}
      <div className="bg-[#0a2240] py-16">
        <div className="container">
          <p className="section-label text-white">17 Publications</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Research Papers
          </h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Peer-reviewed research from ICRA, IROS, NeurIPS, CoRL, HRI and more.
            Papers with demos have an inline <strong className="text-white/80">▶ Demo</strong> button.
          </p>
        </div>
      </div>

      <div className="container py-16">

        {/* ── Filter row ── */}
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
          <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">
            {publications.length} papers · sorted by year
          </span>
          <div className="flex-1" />
          <a
            href="https://scholar.google.com/citations?user=YP9KtBQAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#2c5aa0] hover:text-[#cc0000] transition-colors"
          >
            Google Scholar →
          </a>
        </div>

        {/* ── Paper list ── */}
        <div className="space-y-2">
          {publications.map((pub, idx) => (
            <PaperRow
              key={idx}
              paper={pub}
              isSelected={selected === idx}
              onSelect={() => handleSelect(idx)}
            />
          ))}
        </div>

        {/* ── Robots section ── */}
        <div className="mt-16 pt-12 border-t border-gray-100">
          <p className="section-label">Platforms</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Where We Test</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              'Boston Dynamics Spot',
              'Hello Robot Stretch 3',
              'Franka Research 3',
              'ABB YuMi',
              'Unitree Go1',
            ].map((robot) => (
              <div key={robot} className="card p-4 text-center">
                <p className="text-sm font-semibold text-gray-900">{robot}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
