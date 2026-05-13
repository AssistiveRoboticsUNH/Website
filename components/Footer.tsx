import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { href: '/research', label: 'Research' },
  { href: '/publications', label: 'Publications' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/about', label: 'About' },
];

export default function Footer() {
  return (
    <footer className="bg-[#070f1a] text-white">
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-9 w-9 bg-white rounded-lg p-1.5 flex-shrink-0">
                <Image src="/logo.png" alt="CARL Lab" fill className="object-contain p-0.5" unoptimized />
              </div>
              <div>
                <p className="font-bold text-white leading-none">CARL Lab</p>
                <p className="text-white/40 text-xs mt-0.5">University of New Hampshire</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Building robots that learn from humans and help humans — through imitation learning, visuomotor control, and safety verification.
            </p>
            <p className="mt-4 text-sm">
              <a href="mailto:carl@cs.unh.edu" className="text-[#cc0000] hover:text-white font-semibold transition-colors">
                carl@cs.unh.edu
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white/30 text-2xs font-bold tracking-widest uppercase mb-4">Navigation</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <p className="text-white/30 text-2xs font-bold tracking-widest uppercase mb-4">Location</p>
            <address className="not-italic text-white/60 text-sm space-y-1">
              <p>Kingsbury Hall, Room S-108</p>
              <p>Department of Computer Science</p>
              <p>University of New Hampshire</p>
              <p>Durham, NH 03824</p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/25">
          <p>© {new Date().getFullYear()} Cognitive Assistive Robotics Lab · University of New Hampshire</p>
          <a
            href="https://scholar.google.com/citations?user=YP9KtBQAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/50 transition-colors"
          >
            Google Scholar →
          </a>
        </div>
      </div>
    </footer>
  );
}
