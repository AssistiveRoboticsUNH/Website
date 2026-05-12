import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-[#cc0000]">
      <div className="container py-3">
        <div className="flex justify-between items-center gap-8">
          <Link href="/" className="flex-shrink-0 font-bold text-[#1a3a52] hover:text-[#cc0000] transition text-lg">
            CARL Lab
          </Link>

          <div className="hidden md:flex gap-8 text-sm">
            <Link href="/" className="text-gray-700 hover:text-[#2c5aa0] transition font-medium">Home</Link>
            <Link href="/about" className="text-gray-700 hover:text-[#2c5aa0] transition font-medium">About</Link>
            <Link href="/projects" className="text-gray-700 hover:text-[#2c5aa0] transition font-medium">Projects</Link>
            <Link href="/research" className="text-gray-700 hover:text-[#2c5aa0] transition font-medium">Research</Link>
            <Link href="/team" className="text-gray-700 hover:text-[#2c5aa0] transition font-medium">Team</Link>
            <Link href="/publications" className="text-gray-700 hover:text-[#2c5aa0] transition font-medium">Publications</Link>
          </div>

          <div className="md:hidden">
            <button className="text-[#1a3a52] font-bold">≡</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
