import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="container-xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">CARL Lab</h3>
            <p className="text-gray-300 text-sm">Cognitive Assistive Robotics Lab at University of New Hampshire</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-300 hover:text-white">About</Link></li>
              <li><Link href="/research" className="text-gray-300 hover:text-white">Research</Link></li>
              <li><Link href="/publications" className="text-gray-300 hover:text-white">Publications</Link></li>
              <li><Link href="/team" className="text-gray-300 hover:text-white">Team</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-gray-300 text-sm">
              Email: <a href="mailto:arl@cs.unh.edu" className="hover:text-white">arl@cs.unh.edu</a>
            </p>
            <p className="text-gray-300 text-sm mt-2">
              Location: Kingsbury S 108<br />
              University of New Hampshire
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white">ArXiv</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">GitHub</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">RSS Feed</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Cognitive Assistive Robotics Lab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
