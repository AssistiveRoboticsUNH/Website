import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    tag: 'arXiv 2025 · Flow Matching',
    title: 'Trajectory-Consistent Flow Matching',
    team: 'Riad Ahmed, Sujosh Nag, Moniruzzaman Akash, Mostafa Hussein, Momotaz Begum',
    arxiv: '2605.08511',
    problem: 'Flow matching policies train on pointwise velocity objectives but infer by integrating those fields — a fundamental mismatch that causes compounding error on long-horizon tasks.',
    contributions: [
      'Auxiliary rectified flow regression with uniform temporal supervision',
      'Multi-step trajectory consistency loss addressing integrated displacement',
      'Velocity field regularization preventing oscillatory behavior',
      'Higher-order Runge-Kutta integration to reduce discretization error',
    ],
    result: '70–100% success on long-horizon manipulation; 100% on precision placement. Baselines: 0%.',
    highlight: '100%',
    highlightLabel: 'precision placement accuracy',
  },
  {
    tag: 'arXiv 2025 · Safety',
    title: 'To Do or Not to Do: Safety of Visuomotor Policies',
    team: 'Riad Ahmed, Moniruzzaman Akash, Momotaz Begum',
    arxiv: '2605.01201',
    problem: 'Imitation-learned policies fail silently — drifting out of their training distribution with no awareness. In assistive settings, this is unacceptable.',
    contributions: [
      'Task-agnostic safety monitoring without task-specific tuning',
      'Out-of-distribution detection for visuomotor policies',
      'Human-deferral mechanism: robot asks for help when uncertain',
      'Validated across multiple robot platforms and manipulation tasks',
    ],
    result: 'Enables reliable deployment of learned policies in field robotics where task success alone is insufficient.',
    highlight: 'OOD',
    highlightLabel: 'detection framework',
  },
  {
    tag: 'arXiv 2025 · Safety',
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring',
    team: 'Riad Ahmed, Momotaz Begum',
    arxiv: '2605.01195',
    problem: 'Existing safety monitors require task-specific engineering. TAIL-Safe eliminates this overhead.',
    contributions: [
      'Single framework generalizes across tasks and robot morphologies',
      'No task-specific tuning or labeled failure data required',
      'Real-time monitoring compatible with any imitation learning policy',
      'Tested on diverse manipulation and navigation tasks',
    ],
    result: 'Task-agnostic safety — one monitor for every policy.',
    highlight: '1',
    highlightLabel: 'framework, any robot',
  },
];

const methodology = [
  { title: 'Real Robot Validation', body: 'Every algorithm runs on physical hardware — Spot, Stretch 3, Franka FR3, ABB YuMi, Unitree Go1. No sim-only results.' },
  { title: 'Safety First', body: 'Each method ships with monitoring and verification. We do not deploy learned policies without safety guarantees.' },
  { title: 'Scalable by Design', body: 'Methods are designed to generalize across robot morphologies, task types, and object categories — not just the training distribution.' },
  { title: 'Human-Centered', body: 'Research is motivated by real assistive needs and validated with occupational therapists, nurses, and end-users.' },
];

export default function Research() {
  return (
    <>
      {/* ── Header ── */}
      <div className="bg-[#0a2240] py-16">
        <div className="container">
          <p className="section-label text-white">CARL Lab Research</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">Current Research</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Our work combines imitation learning, visuomotor control, and safety verification to build robots that are reliable, safe, and genuinely useful.
          </p>
        </div>
      </div>

      {/* ── Research image banner ── */}
      <div className="relative h-56 overflow-hidden bg-gray-900">
        <Image
          src="/research-header.png"
          alt="Robot manipulation research"
          fill
          className="object-cover object-center opacity-70"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a2240]/60 to-transparent" />
      </div>

      <div className="container py-16 md:py-20">

        {/* ── Current Focus intro ── */}
        <div className="max-w-3xl mb-16">
          <p className="section-label">2025 Focus</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
            Flow matching + safety = robust assistive policies
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our current research concentrates on two interconnected challenges: making visuomotor policies that actually work on long-horizon tasks, and ensuring those policies fail safely when they encounter the unexpected.
          </p>
        </div>

        {/* ── Research Projects ── */}
        <div className="space-y-10 mb-20">
          {projects.map((proj) => (
            <div key={proj.arxiv} className="rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm">
              {/* Top bar */}
              <div className="bg-[#0a2240] px-8 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="badge-red text-2xs">{proj.tag}</span>
                  <span className="text-white/40 text-xs">{proj.team}</span>
                </div>
                <a
                  href={`https://arxiv.org/abs/${proj.arxiv}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-white/60 hover:text-white transition-colors flex-shrink-0"
                >
                  arXiv:{proj.arxiv} →
                </a>
              </div>

              <div className="p-8 md:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Main content */}
                  <div className="lg:col-span-3 space-y-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">{proj.title}</h2>

                    <div>
                      <p className="text-2xs font-bold tracking-widest uppercase text-gray-400 mb-2">Problem</p>
                      <p className="text-gray-600 leading-relaxed">{proj.problem}</p>
                    </div>

                    <div>
                      <p className="text-2xs font-bold tracking-widest uppercase text-gray-400 mb-3">Key Contributions</p>
                      <ul className="space-y-2">
                        {proj.contributions.map((c, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#cc0000] text-white text-xs flex items-center justify-center font-bold mt-0.5">{i + 1}</span>
                            <span className="text-gray-700 text-sm">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0a2240] rounded-xl p-5">
                      <p className="text-2xs font-bold tracking-widest uppercase text-white/40 mb-2">Result</p>
                      <p className="text-white font-semibold leading-relaxed">{proj.result}</p>
                    </div>

                    <a
                      href={`https://arxiv.org/abs/${proj.arxiv}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex"
                    >
                      Read the Paper →
                    </a>
                  </div>

                  {/* Stat card */}
                  <div className="lg:col-span-1">
                    <div className="bg-[#cc0000] rounded-2xl p-6 text-center h-full flex flex-col justify-center">
                      <div className="text-5xl font-black text-white mb-3">{proj.highlight}</div>
                      <p className="text-white/80 text-sm font-medium leading-snug">{proj.highlightLabel}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Dementia Care ── */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="relative aspect-video lg:aspect-auto lg:h-full min-h-[280px] bg-gray-100">
            <Image
              src="/robot-dementia.jpg"
              alt="Dementia Care Robot"
              fill
              className="object-cover object-center"
              unoptimized
            />
          </div>
          <div className="p-8 md:p-10">
            <span className="badge-red text-2xs mb-4 block w-fit">Assistive Applications</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              Dementia Care Robot & Smart Home System
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our work extends beyond manipulation to assistive applications where robots help humans with daily living. This system uses learned perception and planning to deliver personalized care protocols — tested in real homes with real patients.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6 text-sm text-gray-700">
              {['Medication reminders', 'Safety alerts', 'Guided exercise', 'Appliance assistance'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000]" />{item}
                </div>
              ))}
            </div>
            <Link href="/projects" className="btn-primary inline-flex">View Full Project</Link>
          </div>
        </div>

        {/* ── Methodology ── */}
        <div>
          <p className="section-label">How We Work</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Research Methodology</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {methodology.map((m, i) => (
              <div key={m.title} className="p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#cc0000]/20 hover:shadow-card-hover transition-all">
                <div className="text-2xl font-black text-gray-100 mb-4 leading-none">{String(i + 1).padStart(2, '0')}</div>
                <h4 className="font-bold text-gray-900 mb-2">{m.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
