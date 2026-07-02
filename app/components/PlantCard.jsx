import Image from 'next/image';

export default function PlantCard({
  name,
  price,
  image,
  description,
  id = '',
  className = '',
}) {
  return (
    <div
      className={`group relative w-full bg-white/5 backdrop-blur-[40px] border border-white/10 rounded-[32px] hover:bg-white/10 transition-all duration-300 px-8 pb-8 pt-28 mt-16 flex flex-col justify-end shadow-xl ${className}`}
      id={id}
    >
      {/* Bell-shaped notch at top center */}
      <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-[44px] h-[22px] bg-[#112316] rounded-b-full z-10" />
      <div className="absolute -top-[2px] left-1/2 -translate-x-1/2 w-[48px] h-[24px] border-b border-x border-white/10 rounded-b-full z-10 bg-transparent" style={{ background: 'transparent' }} />

      {/* Overlapping Plant Image */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-52 h-52 z-20 pointer-events-none transition-transform duration-500 group-hover:scale-110">
        <Image
          src={image}
          alt={name}
          width={208}
          height={208}
          className="object-contain w-full h-full drop-shadow-2xl"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col text-left">
        <h3
          className="text-xl md:text-2xl font-bold text-white mb-3 leading-tight tracking-tight"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          {name}
        </h3>
        
        {description && (
          <p className="text-white/60 text-sm leading-relaxed mb-6 min-h-[48px] line-clamp-3">
            {description}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto">
          <span className="text-white text-xl font-bold tracking-tight">
            Rs. {price}/-
          </span>
          <button className="w-12 h-12 border border-white/20 hover:border-white/50 hover:bg-white/10 rounded-xl flex items-center justify-center text-white transition-all active:scale-95 duration-200 cursor-pointer">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
