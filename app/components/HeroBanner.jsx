import Image from 'next/image';
import Link from 'next/link';

export default function HeroBanner() {
  return (
    <section
      className="relative pt-20 pb-28 lg:pt-28 lg:pb-36"
      id="hero-section"
    >

      {/* Content - Two column layout */}
      <div className="relative z-20 w-full px-8 md:px-16 lg:px-24 xl:px-32 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12 min-h-[75vh]">
        {/* Left content */}
        <div className="flex-1 animate-slide-in-left flex flex-col justify-center w-full">
          <h1
            className="text-5xl md:text-6xl lg:text-[64px] font-bold text-white leading-[1.08] tracking-tight mb-6"
          >
            Earth&rsquo;s Exhale
          </h1>
          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            &ldquo;Earth Exhale&rdquo; symbolizes the purity and vitality of the Earth&rsquo;s natural
            environment and its essential role in sustaining life.
          </p>

          <div className="flex items-center gap-5 flex-wrap mb-12">
            <Link
              href="#top-selling"
              className="px-10 py-3.5 border border-white text-white font-medium text-sm tracking-wider rounded-full hover:bg-white hover:text-[#112316] transition-all duration-300 active:scale-95"
              id="hero-buy-now"
            >
              Buy Now
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 text-white font-medium hover:text-green-300 transition-colors duration-300 group"
              id="hero-live-demo"
            >
              <span className="w-12 h-12 rounded-full border border-white flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                <svg className="w-5 h-5 ml-0.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="text-sm tracking-wide">Live Demo...</span>
            </Link>
          </div>

          {/* Floating Testimonial Card for Ronnie Hamill */}
          <div className="bg-white/10 backdrop-blur-[40px] border border-white/30 rounded-[32px] p-6 w-full max-w-[500px] shadow-2xl relative mt-24 z-20">
            <div className="flex items-start gap-5 mb-4">
              <div className="w-14 h-14 rounded-full overflow-hidden relative bg-white/20 flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
                  alt="Ronnie Hamill"
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="flex flex-col">
                <p className="text-white font-semibold text-base">Ronnie Hamill</p>
                {/* 4.5 Stars */}
                <div className="flex items-center gap-0.5 mt-1">
                  {[...Array(4)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  {/* Half star */}
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <defs>
                      <linearGradient id="half-star">
                        <stop offset="50%" stopColor="currentColor" />
                        <stop offset="50%" stopColor="rgba(255,255,255,0.2)" />
                      </linearGradient>
                    </defs>
                    <path fill="url(#half-star)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-white/80 text-sm md:text-base leading-relaxed italic">
              &ldquo;I can&rsquo;t express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.&rdquo;
            </p>
          </div>
        </div>

        {/* Right side — plant card */}
        <div className="hidden lg:block relative flex-shrink-0 w-[512px] animate-slide-in-right">
          <div className="relative w-full z-20">
            {/* The Glass Card Container */}
            <div className="relative w-full h-[480px] bg-white/10 backdrop-blur-[40px] rounded-[40px] border-[1.5px] border-white/40 px-10 pb-10 pt-28 flex flex-col justify-end shadow-2xl">
              <span className="text-white/40 text-sm font-semibold tracking-wider mb-3 uppercase">
                Indoor Plant
              </span>
              <div className="flex items-center justify-between mb-8">
                <span className="text-white text-3xl font-bold tracking-tight">
                  Aglaonema plant
                </span>
                <span className="text-white text-3xl font-light hover:translate-x-1 transition-transform cursor-pointer">
                  &rarr;
                </span>
              </div>
              <button className="w-full bg-transparent hover:bg-white/10 text-white py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all active:scale-95 duration-200 border-[1.5px] border-white/40 shadow-sm cursor-pointer">
                Buy Now
              </button>

              {/* Pagination indicators: _ . . */}
              <div className="flex justify-center items-center gap-3 mt-6">
                <span className="w-7 h-0.5 bg-white rounded-full" />
                <span className="w-1.5 h-1.5 bg-white/30 rounded-full" />
                <span className="w-1.5 h-1.5 bg-white/30 rounded-full" />
              </div>
            </div>

            {/* Overlapping Plant Image */}
            <div className="absolute -top-[100px] left-1/2 -translate-x-1/2 w-[380px] h-[380px] z-20 pointer-events-none transition-transform duration-500 hover:scale-105">
              <Image
                src="/aglaonema.png"
                alt="Aglaonema plant"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}