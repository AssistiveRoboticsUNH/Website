'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const navLinks = [
  { href: '/research', label: 'Research' },
  { href: '/publications', label: 'Publications' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0" onClick={() => setOpen(false)}>
            <div className="relative h-9 w-9 flex-shrink-0">
              <Image src="/logo.png" alt="CARL Lab" fill className="object-contain" unoptimized />
            </div>
            <div>
              <span className="font-bold text-[#0a2240] text-lg tracking-tight group-hover:text-[#cc0000] transition-colors">
                CARL Lab
              </span>
              <span className="hidden sm:block text-[10px] text-gray-400 font-medium tracking-wide uppercase -mt-0.5">
                University of New Hampshire
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:text-[#0a2240] hover:bg-gray-50 transition-all duration-150"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:carl@cs.unh.edu"
              className="ml-3 px-4 py-2 text-sm font-semibold text-white bg-[#cc0000] rounded-lg hover:bg-[#a80000] transition-all duration-150 shadow-sm"
            >
              Contact
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-[#0a2240] transition-colors rounded-lg hover:bg-gray-50"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="container py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 hover:text-[#0a2240] transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:carl@cs.unh.edu"
              className="mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#cc0000] rounded-lg hover:bg-[#a80000] transition-colors text-center"
              onClick={() => setOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
