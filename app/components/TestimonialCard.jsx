import Image from 'next/image';

export default function TestimonialCard({ name, review, rating = 5, avatar, id = '', avatarStyle = 'round' }) {
  const isSquare = avatarStyle === 'square';
  
  return (
    <div
      className="bg-white/5 backdrop-blur-[40px] border border-white/20 rounded-[32px] p-10 hover:bg-white/10 transition-all duration-500 shadow-xl group h-full flex flex-col"
      id={id}
    >
      {/* Header: User info and Stars */}
      <div className="flex items-center gap-5 mb-6">
        <div className={`w-14 h-14 overflow-hidden bg-white/20 relative flex-shrink-0 ${isSquare ? 'rounded-lg border border-yellow-400' : 'rounded-full'}`}>
          {avatar ? (
            <Image
              src={avatar}
              alt={name}
              fill
              className="object-cover"
              sizes="56px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
              {name.charAt(0)}
            </div>
          )}
        </div>
        
        <div>
          <p className="text-white font-semibold text-lg leading-tight mb-1">{name}</p>
          {/* Stars */}
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-white/20'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {/* Review text */}
      <p className="text-white/70 text-base md:text-lg leading-relaxed italic">
        &ldquo;{review}&rdquo;
      </p>
    </div>
  );
}
