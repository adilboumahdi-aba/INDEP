'use client';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizes = {
    sm: { indep: 'text-2xl', tagline: 'text-[7px]', bar: 'my-0.5' },
    md: { indep: 'text-3xl', tagline: 'text-[8px]', bar: 'my-1' },
    lg: { indep: 'text-5xl', tagline: 'text-[10px]', bar: 'my-1.5' },
  };
  const s = sizes[size];

  return (
    <div className={`flex flex-col items-start select-none leading-none ${className}`}>
      <div className="flex items-baseline">
        <span
          className={`font-display font-black tracking-tight text-white ${s.indep}`}
          style={{ letterSpacing: '-0.03em' }}
        >
          IN
        </span>
        <span
          className={`font-display font-black tracking-tight text-white/50 ${s.indep}`}
          style={{ letterSpacing: '-0.03em' }}
        >
          DEP
        </span>
      </div>
      <div className={`w-full h-px bg-white/60 ${s.bar}`} />
      <span
        className={`font-sans font-light text-white/80 uppercase tracking-widest whitespace-nowrap ${s.tagline}`}
      >
        Ingénieurie, Développement, Conceil
      </span>
    </div>
  );
}
