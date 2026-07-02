import Link from 'next/link';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold tracking-wide rounded-md transition-all duration-300 cursor-pointer';

  const variants = {
    primary: 'bg-[#3A5A40] text-white hover:bg-[#2d4732] active:scale-95',
    outline: 'border-2 border-[#3A5A40] text-[#3A5A40] hover:bg-[#3A5A40] hover:text-white active:scale-95',
    'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-[#112316] active:scale-95',
    ghost: 'text-[#3A5A40] hover:bg-[#3A5A40]/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs uppercase',
    md: 'px-6 py-3 text-sm uppercase',
    lg: 'px-8 py-3.5 text-sm uppercase',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
