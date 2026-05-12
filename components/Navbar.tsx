import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-lg font-bold text-gray-900 hover:text-blue-700 transition">
            CARL Lab
          </Link>

          <div className="hidden md:flex gap-8 text-sm">
            <Link href="/" className="text-gray-700 hover:text-blue-700 transition">Home</Link>
            <Link href="/research" className="text-gray-700 hover:text-blue-700 transition">Research</Link>
            <Link href="/team" className="text-gray-700 hover:text-blue-700 transition">Team</Link>
            <Link href="/publications" className="text-gray-700 hover:text-blue-700 transition">Publications</Link>
          </div>

          <div className="md:hidden">
            <button className="text-gray-700">Menu</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
