import Image from 'next/image';
import Link from 'next/link';

interface SocialLinks {
  website?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
  scholar?: string;
  email?: string;
}

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
  links?: SocialLinks;
}

const pi: TeamMember = {
  name: 'Momotaz Begum',
  role: 'Associate Professor · Principal Investigator',
  image: '/team/momotaz-begum-new.jpg',
  bio: 'Dr. Begum directs the CARL Lab, leading research in imitation learning, visuomotor policies, and assistive robotics for older adults. Recipient of a $2.8M NIA grant for dementia care robot development.',
  links: {
    email: 'momotaz.begum@unh.edu',
    scholar: 'https://scholar.google.com/citations?user=YP9KtBQAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/momotaz-begum/',
    website: 'https://ceps.unh.edu/person/momotaz-begum',
  },
};

const members: TeamMember[] = [
  {
    name: 'Noushad Sojib',
    role: 'Ph.D. Student',
    image: '/team/momotaz-begum.jpg',
    links: {},
  },
  {
    name: 'Moniruzzaman Akash',
    role: "Master's Student",
    image: '/team/monir-akash.jpg',
    links: {},
  },
  {
    name: 'Riad Ahmed',
    role: "Master's Student",
    image: '/team/riad-ahmed.jpg',
    links: {},
  },
  {
    name: 'Sujosh Nag',
    role: 'Undergraduate Researcher',
    image: '/team/sujosh-nag.jpg',
    links: {},
  },
];

const collaborators = [
  { name: 'Dain LaRoche', role: 'Professor, Kinesiology', dept: 'Health & Human Services' },
  { name: 'Sajay Arthanat', role: 'Professor, Occupational Therapy', dept: 'College of Health & Human Services' },
  { name: 'Jing Wang', role: 'Professor, Nursing', dept: 'College of Health & Human Services' },
];

const alumni = [
  { name: 'Paul Gesel', degree: 'PhD 2023', now: 'PickNik Robotics' },
  { name: 'Mostafa Hussein', degree: 'PhD 2022', now: 'Amazon Robotics' },
  { name: 'Madison Clark-Turner', degree: 'PhD 2021', now: 'Charles River Analytics' },
  { name: 'Ola Ghattas', degree: 'PhD Student', now: 'CARL Lab Alumna' },
];

function SocialLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
      title={label}
      className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#cc0000] transition-colors duration-150 font-medium"
    >
      <span>{icon}</span>
      <span>{label}</span>
    </a>
  );
}

export default function Team() {
  return (
    <>
      {/* ── Header ── */}
      <div className="bg-[#0a2240] py-16">
        <div className="container">
          <p className="section-label text-white">Our People</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">The CARL Lab Team</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            A multidisciplinary group of researchers building the next generation of assistive robots.
          </p>
        </div>
      </div>


      <div className="container py-20">

        {/* ── PI ── */}
        <section className="mb-20">
          <p className="section-label">Principal Investigator</p>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-4">
              <div className="relative aspect-square md:aspect-auto md:h-full min-h-[280px] bg-gray-100">
                <Image
                  src={pi.image}
                  alt={pi.name}
                  fill
                  className="object-cover object-top"
                  unoptimized
                />
              </div>
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-1">{pi.name}</h2>
                <p className="text-[#cc0000] font-semibold text-sm mb-6 tracking-wide">{pi.role}</p>
                {pi.bio && <p className="text-gray-600 leading-relaxed mb-6">{pi.bio}</p>}
                <div className="flex flex-wrap gap-5">
                  {pi.links?.email && (
                    <SocialLink href={`mailto:${pi.links.email}`} label={pi.links.email} icon="✉" />
                  )}
                  {pi.links?.scholar && (
                    <SocialLink href={pi.links.scholar} label="Google Scholar" icon="📄" />
                  )}
                  {pi.links?.linkedin && (
                    <SocialLink href={pi.links.linkedin} label="LinkedIn" icon="in" />
                  )}
                  {pi.links?.website && (
                    <SocialLink href={pi.links.website} label="UNH Profile" icon="🌐" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Students ── */}
        <section className="mb-20">
          <p className="section-label">Graduate & Undergraduate Researchers</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {members.map((m) => (
              <div key={m.name} className="card overflow-hidden group">
                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{m.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">{m.role}</p>
                  <div className="flex flex-wrap gap-3">
                    {m.links?.email && (
                      <a href={`mailto:${m.links.email}`} className="text-gray-400 hover:text-[#cc0000] text-xs transition-colors" title="Email">✉</a>
                    )}
                    {m.links?.linkedin && (
                      <a href={m.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#cc0000] text-xs transition-colors font-bold" title="LinkedIn">in</a>
                    )}
                    {m.links?.github && (
                      <a href={m.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#cc0000] text-xs transition-colors" title="GitHub">⌨</a>
                    )}
                    {m.links?.scholar && (
                      <a href={m.links.scholar} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#cc0000] text-xs transition-colors" title="Google Scholar">📄</a>
                    )}
                    {m.links?.website && (
                      <a href={m.links.website} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#cc0000] text-xs transition-colors" title="Website">🌐</a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-gray-400 italic">
            Students: add your profile links in <code className="bg-gray-100 px-1 rounded">app/team/page.tsx</code> — see <code className="bg-gray-100 px-1 rounded">TEAM_PROFILE_TEMPLATE.md</code>.
          </p>
        </section>

        {/* ── Collaborators ── */}
        <section className="mb-20">
          <p className="section-label">Collaborators</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collaborators.map((c) => (
              <div key={c.name} className="card p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#cc0000]/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#cc0000] font-bold text-sm">{c.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{c.name}</h4>
                  <p className="text-sm text-gray-500">{c.role}</p>
                  <p className="text-xs text-gray-400">{c.dept} · UNH</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Alumni ── */}
        <section className="mb-20">
          <p className="section-label">Alumni</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {alumni.map((a) => (
              <div key={a.name} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-500 font-semibold text-sm">{a.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{a.name}</p>
                  <p className="text-xs text-gray-400">{a.degree} · {a.now}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="bg-[#f8f9fa] rounded-2xl p-8 md:p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Join CARL Lab</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-gray-600 mb-4">
                We welcome motivated students interested in robotics, machine learning, and human-robot interaction.
                Reach out to discuss research opportunities.
              </p>
              <a href="mailto:carl@cs.unh.edu" className="btn-primary">
                Contact Us
              </a>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p className="font-semibold text-gray-900 mb-2">Location</p>
              <p>Kingsbury Hall, Room S 108</p>
              <p>Department of Computer Science</p>
              <p>University of New Hampshire</p>
              <p>Durham, NH 03824</p>
              <p className="mt-3">
                <a href="mailto:carl@cs.unh.edu" className="text-[#cc0000] font-semibold hover:underline">carl@cs.unh.edu</a>
              </p>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
