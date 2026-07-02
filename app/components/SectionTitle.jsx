export default function SectionTitle({ title, dark = true, className = '' }) {
  return (
    <div className={`text-center mb-20 ${className}`}>
      <div className="relative inline-block px-10 py-4">
        {/* Left Gold/Sage bracket */}
        <span className="absolute left-0 bottom-0 top-0 w-5 border-l-[3px] border-b-[3px] border-[#a3b18a] rounded-bl-xl pointer-events-none" />
        
        {/* Right Gold/Sage bracket */}
        <span className="absolute right-0 top-0 bottom-0 w-5 border-r-[3px] border-t-[3px] border-[#a3b18a] rounded-tr-xl pointer-events-none" />

        <h2
          className={`text-3xl md:text-4xl font-medium tracking-wide px-3 ${dark ? 'text-white' : 'text-[#112316]'}`}
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
