import Link from 'next/link';
import Image from 'next/image';

const stats = [
  { value: '17', label: 'Publications' },
  { value: '6+', label: 'Robot Platforms' },
  { value: '9', label: 'Active Projects' },
];

const highlights = [
  {
    tag: 'arXiv 2025',
    title: 'Trajectory-Consistent Flow Matching',
    desc: '70–100% success on long-horizon manipulation tasks',
    href: 'https://arxiv.org/abs/2605.08511',
  },
  {
    tag: 'arXiv 2025',
    title: 'TAIL-Safe: Task-Agnostic Safety Monitoring',
    desc: 'Robots that know when not to act',
    href: 'https://arxiv.org/abs/2605.01195',
  },
];

export default function Hero() {
  return (
    <section>
      {/* ── Main Hero ── */}
      <div className="bg-[#0a2240]">
        <div className="container py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <div>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.0] mb-6 tracking-tight">
                Robots that<br />
                <span className="text-[#cc0000]">learn.</span><br />
                Robots that<br />
                <span className="text-[#cc0000]">help.</span>
              </h1>

              <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-lg">
                The Cognitive Assistive Robotics Lab builds imitation learning, visuomotor control, and safety-verification algorithms for real-world assistive applications.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/research" className="inline-flex items-center gap-2 bg-[#cc0000] text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-[#a80000] transition-all shadow-lg hover:shadow-red-900/40 hover:-translate-y-0.5 active:translate-y-0">
                  Our Research →
                </Link>
                <Link href="/publications" className="inline-flex items-center gap-2 border border-white/20 text-white/80 px-8 py-4 rounded-lg font-semibold text-base hover:border-white/50 hover:text-white hover:bg-white/5 transition-all">
                  Papers & Demos
                </Link>
              </div>

              <div className="flex flex-wrap gap-8 pt-6 border-t border-white/10">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl md:text-3xl font-black text-white tracking-tight">{s.value}</div>
                    <div className="text-white/40 text-xs font-semibold tracking-widest uppercase mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — lab hero image + recent paper cards */}
            <div className="hidden lg:block space-y-4">
              <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl">
                <Image
                  src="/lab-hero.jpg"
                  alt="Robot manipulation research at CARL Lab"
                  fill
                  className="object-cover object-center"
                  unoptimized
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2240]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="badge-red text-xs">Robot Learning Lab</span>
                  <span className="text-white/60 text-xs">UNH · Kingsbury Hall</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { v: '17', l: 'Publications' },
                  { v: '6+', l: 'Robots' },
                  { v: '9', l: 'Projects' },
                ].map((s) => (
                  <div key={s.l} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-white text-xl font-black">{s.v}</div>
                    <p className="text-white/40 text-xs mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Recent Highlights ticker ── */}
      <div className="bg-white border-b border-gray-100">
        <div className="container py-5">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <span className="text-2xs font-bold tracking-widest uppercase text-[#cc0000] flex-shrink-0 sm:pr-6 sm:border-r sm:border-gray-200">
              Latest
            </span>
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              {highlights.map((h) => (
                <a
                  key={h.href}
                  href={h.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center gap-3 px-4 py-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all group"
                >
                  <span className="flex-shrink-0 text-2xs font-bold bg-[#cc0000] text-white px-1.5 py-0.5 rounded">{h.tag}</span>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#cc0000] transition-colors truncate">{h.title}</span>
                  <span className="hidden md:block text-xs text-gray-400 truncate flex-shrink-0">— {h.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
