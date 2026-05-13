import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <div className="bg-[#0a2240] py-16">
        <div className="container">
          <p className="section-label text-white">Who We Are</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">About CARL Lab</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            A university robotics lab built around one question: how do we make robots that actually help people?
          </p>
        </div>
      </div>

      {/* ── Full-width lab photo ── */}
      <div className="relative h-72 md:h-96 overflow-hidden bg-gray-900">
        <Image
          src="/lab-team.jpg"
          alt="CARL Lab at University of New Hampshire"
          fill
          className="object-cover object-center"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a2240]/50" />
        <div className="absolute bottom-6 left-0 right-0 container">
          <p className="text-white/70 text-sm font-medium">Kingsbury Hall · University of New Hampshire · Durham, NH</p>
        </div>
      </div>

      <div className="container py-16 md:py-20">

        {/* ── Mission ── */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <p className="section-label">Mission</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Building robots that learn from humans and help humans
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The Cognitive Assistive Robotics Lab (CARL) at the University of New Hampshire develops learning and perception algorithms that enable robots to understand human tasks, learn from demonstrations, and execute complex manipulation and assistance behaviors in real-world environments.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our research spans imitation learning, temporal feature learning from video, trajectory learning, human-robot interaction, and safety verification. We focus on algorithms that adapt to real-world variability while maintaining safe, effective human-robot collaboration.
            </p>
          </div>
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-[#cc0000] text-white">
              <div className="text-3xl font-black mb-1">17</div>
              <p className="text-white/80 text-sm font-medium">Peer-reviewed publications</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0a2240] text-white">
              <div className="text-3xl font-black mb-1">6+</div>
              <p className="text-white/80 text-sm font-medium">Real robot platforms</p>
            </div>
            <div className="p-5 rounded-2xl border-2 border-gray-200 text-gray-900">
              <div className="text-3xl font-black mb-1">9</div>
              <p className="text-gray-500 text-sm font-medium">Active research projects</p>
            </div>
          </div>
        </section>

        {/* ── Research Approach ── */}
        <section className="mb-20">
          <p className="section-label">Research Approach</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-10">How we do science</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: 'Learning from Demonstration',
                body: 'Robots learn complex manipulation and assistance behaviors by observing and analyzing human demonstrations, reducing the need for manual programming.',
              },
              {
                title: 'Temporal Feature Extraction',
                body: 'Understanding relationships between spatial features across time to comprehend sequential tasks from video demonstrations.',
              },
              {
                title: 'Vision-Based Control',
                body: 'Developing visuomotor policies that directly map visual observations to robot control actions for natural task execution.',
              },
              {
                title: 'Safe Deployment',
                body: 'Every algorithm ships with monitoring and verification. We do not consider a method ready until it fails safely.',
              },
            ].map((item) => (
              <div key={item.title} className="p-7 rounded-2xl border border-gray-100 bg-white hover:border-[#cc0000]/20 hover:shadow-card-hover transition-all group">
                <div className="w-6 h-0.5 bg-[#cc0000] mb-5" />
                <h3 className="font-bold text-gray-900 text-base mb-3 group-hover:text-[#0a2240] transition-colors">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact / CTA ── */}
        <section className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-[#0a2240] p-10 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-4">Contact CARL Lab</h2>
              <div className="space-y-1 text-sm text-white/60 mb-6">
                <p>Kingsbury Hall, Room S-108</p>
                <p>Department of Computer Science</p>
                <p>University of New Hampshire</p>
                <p>Durham, NH 03824</p>
              </div>
              <a href="mailto:carl@cs.unh.edu" className="inline-flex items-center gap-2 text-[#cc0000] font-bold hover:text-white transition-colors text-sm">
                carl@cs.unh.edu →
              </a>
            </div>
            <div className="bg-[#cc0000] p-10 md:p-12 flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-white mb-4">Interested in Joining?</h2>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                We welcome motivated students interested in robotics, machine learning, and human-robot interaction. Reach out to discuss research opportunities.
              </p>
              <div className="flex gap-4">
                <a href="mailto:carl@cs.unh.edu" className="inline-flex items-center gap-2 bg-white text-[#cc0000] font-bold px-6 py-3 rounded-lg text-sm hover:bg-white/90 transition-colors">
                  Email Us
                </a>
                <Link href="/team" className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg text-sm hover:border-white/70 hover:bg-white/10 transition-all">
                  Meet the Team
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
