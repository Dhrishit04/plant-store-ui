'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [plantsDropdownOpen, setPlantsDropdownOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent" id="navbar">
      <div className="w-full flex items-center justify-between px-8 md:px-16 lg:px-24 xl:px-32 py-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5" id="logo-link">
          <span className="text-xl" role="img" aria-label="Plant emoji">🪴</span>
          <span
            className="text-white text-[15px] font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            FloraVision.
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <Link
            href="/"
            className="text-white text-[13px] font-medium hover:text-green-300 transition-colors duration-300"
            id="nav-home"
          >
            Home
          </Link>
          <div className="relative" id="nav-plants-type">
            <button
              onClick={() => setPlantsDropdownOpen(!plantsDropdownOpen)}
              className="flex items-center gap-1 text-white text-[13px] font-medium hover:text-green-300 transition-colors duration-300 cursor-pointer"
              aria-expanded={plantsDropdownOpen}
              aria-haspopup="true"
            >
              Plants Type
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${plantsDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {plantsDropdownOpen && (
              <div className="absolute top-full mt-2 w-48 bg-[#1a3a20] backdrop-blur-sm rounded-lg shadow-xl border border-white/10 py-2 animate-fade-in">
                <Link href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors">Indoor Plants</Link>
                <Link href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors">Outdoor Plants</Link>
                <Link href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors">Succulents</Link>
                <Link href="#" className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors">Flowering Plants</Link>
              </div>
            )}
          </div>
          <Link
            href="#"
            className="text-white text-[13px] font-medium hover:text-green-300 transition-colors duration-300"
            id="nav-more"
          >
            More
          </Link>
          <Link
            href="#footer"
            className="text-white text-[13px] font-medium hover:text-green-300 transition-colors duration-300"
            id="nav-contact"
          >
            Contact
          </Link>
        </div>

        {/* Right side icons & hamburger (always visible) */}
        <div className="flex items-center gap-5">
          <button
            className="text-white hover:text-green-300 transition-colors duration-300 cursor-pointer"
            aria-label="Search"
            id="search-button"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            className="text-white hover:text-green-300 transition-colors duration-300 cursor-pointer relative"
            aria-label="Shopping cart"
            id="cart-button"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
          <button
            className="text-white hover:text-green-300 transition-colors duration-300 cursor-pointer p-2 flex flex-col gap-1.5 justify-center items-center w-8 h-8"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            id="menu-toggle-button"
          >
            <span className={`h-0.5 w-6 bg-white transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1' : ''}`} />
            <span className={`h-0.5 w-6 bg-white transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-1' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#112316]/95 backdrop-blur-lg border-t border-white/10 animate-fade-in z-50" id="mobile-menu">
          <div className="flex flex-col px-6 py-4 gap-3">
            <Link href="/" className="text-white text-base font-medium py-2 hover:text-green-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link href="#" className="text-white text-base font-medium py-2 hover:text-green-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>Plants Type</Link>
            <Link href="#" className="text-white text-base font-medium py-2 hover:text-green-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>More</Link>
            <Link href="#footer" className="text-white text-base font-medium py-2 hover:text-green-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
