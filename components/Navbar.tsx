import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container py-4">
        <div className="flex justify-between items-center gap-8">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="CARL Lab"
              width={120}
              height={40}
              className="h-10 w-auto"
              unoptimized
            />
          </Link>

          <div className="hidden md:flex gap-8 text-sm">
            <Link href="/" className="text-gray-700 hover:text-blue-700 transition font-medium">Home</Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-700 transition font-medium">About</Link>
            <Link href="/projects" className="text-gray-700 hover:text-blue-700 transition font-medium">Projects</Link>
            <Link href="/research" className="text-gray-700 hover:text-blue-700 transition font-medium">Research</Link>
            <Link href="/team" className="text-gray-700 hover:text-blue-700 transition font-medium">Team</Link>
            <Link href="/publications" className="text-gray-700 hover:text-blue-700 transition font-medium">Publications</Link>
          </div>

          <div className="md:hidden">
            <button className="text-gray-700">Menu</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
