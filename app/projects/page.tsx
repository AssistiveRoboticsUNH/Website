import Image from 'next/image';
import Link from 'next/link';

export default function Projects() {
  return (
    <>
      <div className="bg-[#0a2240] py-16">
        <div className="container">
          <p className="section-label text-white">Active Work</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">Research Projects</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            From assistive care robots to agricultural autonomy — all tested on real hardware, in real environments.
          </p>
        </div>
      </div>

      <div className="container py-16 md:py-20">

        {/* ── Dementia Care ── */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] group sticky top-6">
              <Image
                src="/robot-dementia.jpg"
                alt="Dementia Care Robot"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute top-4 left-4">
                <span className="badge-red">Flagship · NIA Funded</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2240]/40 to-transparent" />
            </div>

            <div>
              <p className="section-label">Project 01</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
                Dementia Care Robot & Smart Home System
              </h2>
              <p className="text-gray-400 text-sm font-semibold mb-6 tracking-wide uppercase">National Institute on Aging · R01AG075892</p>

              <p className="text-gray-600 mb-6 leading-relaxed">
                An autonomous robot paired with smart home sensors to help older adults with Alzheimer's and related dementias age safely in place. The system uses learned perception and AI planning to deliver personalized, adaptive care protocols — reducing caregiver burden while maintaining patient dignity.
              </p>

              <div className="bg-[#f8f9fa] rounded-xl p-6 mb-6">
                <h4 className="font-bold text-gray-900 mb-4">How It Works</h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-0">
                  Smart home sensors and IoT devices continuously monitor residents and trigger personalized care protocols. The robot adapts to individual home layouts and uses computer vision for activity recognition, medication tracking, and anomaly detection.
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-gray-900 mb-3">Capabilities</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Medication reminders',
                    'Safety alerts',
                    'Guided exercise routines',
                    'Appliance assistance',
                    'Activity recognition',
                    'Anomaly detection',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3">Multidisciplinary Team</h4>
                <div className="space-y-2">
                  {[
                    ['Momotaz Begum', 'CS · AI & Technical Lead'],
                    ['Sajay Arthanat', 'Occupational Therapy'],
                    ['Jing Wang', 'Nursing · Ethical Implications'],
                    ['Dain LaRoche', 'Kinesiology · Exercise Protocols'],
                  ].map(([name, role]) => (
                    <div key={name} className="flex items-center gap-3 text-sm">
                      <span className="font-semibold text-gray-900 w-36 flex-shrink-0">{name}</span>
                      <span className="text-gray-500">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0a2240] rounded-xl p-5 mb-6">
                <p className="text-white/70 text-sm italic">
                  "Generalist AI is not ready yet to be deployed in robots that directly serve humans in community settings." — Momotaz Begum
                </p>
              </div>

              <a
                href="https://www.unh.edu/unhtoday/2025/11/unhs-dementia-care-robot-project-enters-home-testing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                Read UNH Today Article →
              </a>
            </div>
          </div>
        </section>

        {/* ── Robots for Foraging ── */}
        <section className="mb-20 border-t border-gray-100 pt-20">
          <div className="max-w-3xl">
            <p className="section-label">Project 02</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">
              Robots for Foraging & Harvesting
            </h2>
            <p className="text-gray-400 text-sm font-semibold mb-6 tracking-wide uppercase">Agricultural Autonomy</p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Extending CARL Lab's learning-based control expertise to agricultural robotics. This project develops autonomous systems for foraging and harvesting in unstructured outdoor environments — tackling autonomous navigation, object detection, and manipulation in conditions that can't be scripted.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Robots learn agricultural tasks through demonstration and environment interaction, applying the same core techniques we use for assistive applications: imitation learning, adaptive control, and safety-aware deployment.
            </p>
            <a
              href="https://robotsforaging.cs.unh.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
            >
              Visit Project Site →
            </a>
          </div>
        </section>

        {/* ── Research Areas grid ── */}
        <section className="border-t border-gray-100 pt-20">
          <p className="section-label">Research Areas</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-10">All Active Research Directions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Learning from Demonstration', body: 'Manipulation, assistance, and care behaviors learned directly from human demos.' },
              { title: 'Temporal Feature Extraction', body: 'Understanding spatial-temporal relationships in video to comprehend sequential tasks.' },
              { title: 'Policy Learning from Video', body: 'Hierarchical approaches to learning high-level task policies from unlabeled video.' },
              { title: 'Trajectory Learning', body: 'Robust motion learning with spatial and temporal variation through control strategies.' },
              { title: 'Activity Recognition', body: 'Temporal reasoning and wearable sensors to recognize human activities for assistive applications.' },
              { title: 'Robot-Mediated Intervention', body: 'Deep RL for structured sequential tasks in behavioral and therapeutic interventions.' },
            ].map((area) => (
              <div key={area.title} className="p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#cc0000]/20 hover:shadow-card-hover transition-all">
                <div className="w-6 h-0.5 bg-[#cc0000] mb-4" />
                <h3 className="font-bold text-gray-900 text-base mb-2">{area.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{area.body}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
