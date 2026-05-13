import Hero from '@/components/Hero';
import Link from 'next/link';
import Image from 'next/image';

const papers = [
  {
    tag: 'Flow Matching',
    title: 'Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning',
    authors: 'Ahmed · Nag · Akash · Hussein · Begum',
    result: '70–100% on tasks where baselines score 0%',
    arxiv: '2605.08511',
  },
  {
    tag: 'Safety',
    title: 'To Do or Not to Do: Ensuring Safety of Visuomotor Policies',
    authors: 'Ahmed · Akash · Begum',
    result: 'Task-agnostic monitoring that defers to humans',
    arxiv: '2605.01201',
  },
  {
    tag: 'Safety',
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring',
    authors: 'Ahmed · Begum',
    result: 'Cross-platform safety without task-specific tuning',
    arxiv: '2605.01195',
  },
];

const areas = [
  {
    num: '01',
    title: 'Imitation Learning',
    body: 'Robots learn manipulation and care tasks directly from human demonstrations — no hand-coding of behavior.',
  },
  {
    num: '02',
    title: 'Visuomotor Control',
    body: 'End-to-end visual policies map camera inputs to robot actions via flow matching and diffusion.',
  },
  {
    num: '03',
    title: 'Safety Verification',
    body: 'Task-agnostic monitoring detects out-of-distribution states and delegates decisions to humans.',
  },
  {
    num: '04',
    title: 'Assistive Robotics',
    body: 'Deployed systems for dementia care, neurorehabilitation, and aging-in-place — tested with real patients.',
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* ── Research Areas ── */}
      <section className="bg-white py-20">
        <div className="container">
          <p className="section-label">What We Study</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 max-w-2xl leading-tight">
            Building robots that learn, adapt, and stay safe
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {areas.map((a) => (
              <div key={a.num} className="p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#cc0000]/30 hover:shadow-card-hover transition-all duration-200">
                <div className="w-8 h-0.5 bg-[#cc0000] mb-5" />
                <h3 className="text-base font-bold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Project ── */}
      <section className="bg-[#f8f9fa] py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Funded Project</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                Dementia Care Robot
              </h2>
              <p className="text-gray-400 font-semibold text-sm mb-6 tracking-wide">National Institute on Aging · R01AG075892</p>

              <p className="text-gray-600 mb-8 text-base leading-relaxed">
                An autonomous home robot that helps older adults with Alzheimer's and related dementias age in place — using smart sensors, personalized care protocols, and continuous safety monitoring to reduce caregiver burden.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  'Medication reminders',
                  'Anomaly detection',
                  'Exercise guidance',
                  'Appliance assistance',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <Link href="/projects" className="btn-primary">
                  Full Project Details
                </Link>
                <a
                  href="https://www.unh.edu/unhtoday/2025/11/unhs-dementia-care-robot-project-enters-home-testing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  UNH News
                </a>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] group">
              <Image
                src="/robot-dementia.jpg"
                alt="Dementia Care Robot assisting in home"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#0a2240]/20" />
              <div className="absolute top-4 left-4">
                <span className="badge-red">Flagship Project</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Latest Papers ── */}
      <section className="bg-[#0a2240] py-20">
        <div className="container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#cc0000] text-2xs font-bold tracking-widest uppercase mb-3">arXiv 2025</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Recent Publications
              </h2>
            </div>
            <Link
              href="/publications"
              className="hidden sm:inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors"
            >
              All 17 papers →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {papers.map((p) => (
              <a
                key={p.arxiv}
                href={`https://arxiv.org/abs/${p.arxiv}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#cc0000]/40 transition-all duration-200 group"
              >
                <span className="badge-red text-2xs mb-4 self-start">{p.tag}</span>
                <h3 className="text-white font-semibold text-sm leading-snug mb-3 group-hover:text-[#cc0000] transition-colors flex-1">
                  {p.title}
                </h3>
                <p className="text-white/40 text-xs mb-4">{p.authors}</p>
                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-white/55 text-xs">{p.result}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Meet the Lab — creative split with gathering photo ── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            {/* Photo column — portrait, intentionally tall */}
            <div className="lg:col-span-2 relative min-h-[400px] lg:min-h-[560px] bg-gray-900">
              <Image
                src="/lab-gathering.jpg"
                alt="CARL Lab students with Boston Dynamics Spot robot"
                fill
                className="object-cover object-[center_20%]"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a2240]/30 lg:bg-gradient-to-t lg:from-[#0a2240]/50 lg:to-transparent" />
            </div>

            {/* Content column */}
            <div className="lg:col-span-3 bg-[#0a2240] p-10 md:p-14 flex flex-col justify-center">
              <p className="section-label text-white">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Students. Researchers.<br />Robot builders.
              </h2>
              <p className="text-white/65 text-base leading-relaxed mb-8">
                CARL Lab is a team of graduate and undergraduate researchers at UNH passionate about making robots genuinely useful to people. We build things, break things, and figure out why — on real robots, in real labs.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <div className="text-2xl font-black text-[#cc0000] mb-1">4</div>
                  <p className="text-white/50 text-xs uppercase tracking-wide font-semibold">Active Researchers</p>
                </div>
                <div>
                  <div className="text-2xl font-black text-[#cc0000] mb-1">Spot</div>
                  <p className="text-white/50 text-xs uppercase tracking-wide font-semibold">& 5 more platforms</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Link href="/team" className="btn-primary">
                  Meet the Team
                </Link>
                <a href="mailto:carl@cs.unh.edu" className="inline-flex items-center gap-2 border border-white/20 text-white/80 px-7 py-3.5 rounded-lg font-semibold text-sm hover:border-white/50 hover:text-white transition-all">
                  Join Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
