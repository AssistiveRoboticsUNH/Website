import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1a3a52] text-white mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8 text-sm">
          <div>
            <h3 className="font-bold mb-3 text-white">CARL Lab</h3>
            <p className="text-gray-200">
              Cognitive Assistive Robotics Lab<br />
              University of New Hampshire<br />
              Kingsbury Hall, Room S-108
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-3 text-white">Contact</h3>
            <p className="text-gray-200">
              Email: <a href="mailto:carl@cs.unh.edu" className="text-[#cc0000] hover:text-white transition">carl@cs.unh.edu</a><br />
              Phone: (603) 862-2046
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-3 text-white">Navigation</h3>
            <div className="space-y-1">
              <p><Link href="/about" className="text-gray-200 hover:text-[#cc0000] transition">About</Link></p>
              <p><Link href="/projects" className="text-gray-200 hover:text-[#cc0000] transition">Projects</Link></p>
              <p><Link href="/research" className="text-gray-200 hover:text-[#cc0000] transition">Research</Link></p>
              <p><Link href="/team" className="text-gray-200 hover:text-[#cc0000] transition">Team</Link></p>
              <p><Link href="/publications" className="text-gray-200 hover:text-[#cc0000] transition">Publications</Link></p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Cognitive Assistive Robotics Lab. University of New Hampshire.
        </div>
      </div>
    </footer>
  );
}
