import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container-xl">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold hover:text-blue-400">
            <span className="text-2xl">🤖</span>
            <span>CARL Lab</span>
          </Link>

          <div className="hidden md:flex gap-8">
            <Link href="/" className="hover:text-blue-400 transition">Home</Link>
            <Link href="/about" className="hover:text-blue-400 transition">About</Link>
            <Link href="/team" className="hover:text-blue-400 transition">Team</Link>
            <Link href="/research" className="hover:text-blue-400 transition">Research</Link>
            <Link href="/publications" className="hover:text-blue-400 transition">Publications</Link>
            <Link href="/news" className="hover:text-blue-400 transition">News</Link>
          </div>

          <div className="md:hidden">
            <button className="p-2 hover:bg-slate-700 rounded">☰</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
