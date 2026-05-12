import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8 text-sm">
          <div>
            <h3 className="font-bold mb-3">CARL Lab</h3>
            <p className="text-gray-700">
              Cognitive Assistive Robotics Lab<br />
              University of New Hampshire<br />
              Kingsbury Hall, Room S-108
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-3">Contact</h3>
            <p className="text-gray-700">
              Email: <a href="mailto:carl@cs.unh.edu" className="text-blue-700 hover:underline">carl@cs.unh.edu</a><br />
              Phone: (603) 862-2046
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-3">Navigation</h3>
            <div className="space-y-1">
              <p><Link href="/about" className="text-blue-700 hover:underline">About</Link></p>
              <p><Link href="/projects" className="text-blue-700 hover:underline">Projects</Link></p>
              <p><Link href="/research" className="text-blue-700 hover:underline">Research</Link></p>
              <p><Link href="/team" className="text-blue-700 hover:underline">Team</Link></p>
              <p><Link href="/publications" className="text-blue-700 hover:underline">Publications</Link></p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Cognitive Assistive Robotics Lab. University of New Hampshire.
        </div>
      </div>
    </footer>
  );
}
