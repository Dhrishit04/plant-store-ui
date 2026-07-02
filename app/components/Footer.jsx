'use client';

import Link from 'next/link';

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-[#112316] text-white pt-24 pb-12" id="footer">
      <div className="px-8 md:px-16 lg:px-24 xl:px-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl" role="img" aria-label="Plant emoji">🪴</span>
              <span className="text-2xl font-bold tracking-tight">FloraVision.</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed max-w-sm font-light">
              &ldquo;From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment.&rdquo;
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-6 md:pl-10">
            <h3 className="text-xl font-bold tracking-wide">Quick Link&rsquo;s</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/" className="text-white hover:text-green-300 transition-colors text-sm underline underline-offset-4 decoration-white/30">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#top-selling" className="text-white hover:text-green-300 transition-colors text-sm underline underline-offset-4 decoration-white/30">
                  Type&rsquo;s Of plant&rsquo;s
                </Link>
              </li>
              <li>
                <Link href="#footer" className="text-white hover:text-green-300 transition-colors text-sm underline underline-offset-4 decoration-white/30">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-green-300 transition-colors text-sm underline underline-offset-4 decoration-white/30">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-bold tracking-wide">For Every Update.</h3>
            <form onSubmit={handleSubmit} className="flex w-full max-w-md border border-white/20 rounded-full p-1.5 bg-transparent" id="newsletter-form">
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-transparent text-white text-sm px-4 py-2 flex-grow outline-none border-none placeholder-white/50"
                aria-label="Email address"
                required
              />
              <button
                type="submit"
                className="bg-white hover:bg-white/90 text-[#112316] font-bold text-xs uppercase px-6 py-2.5 rounded-full transition-all active:scale-95 duration-200 cursor-pointer flex-shrink-0"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-row items-center justify-between gap-6">
          {/* Social text links */}
          <div className="flex items-center gap-8 text-sm font-bold tracking-wider">
            <a href="#" className="hover:text-green-300 transition-colors">FB</a>
            <a href="#" className="hover:text-green-300 transition-colors">TW</a>
            <a href="#" className="hover:text-green-300 transition-colors">LI</a>
          </div>
          
          {/* Copyright with exact typo */}
          <p className="text-white/90 text-sm font-light">
            FloraVision &copy; all right reserve
          </p>
        </div>
      </div>
    </footer>
  );
}
