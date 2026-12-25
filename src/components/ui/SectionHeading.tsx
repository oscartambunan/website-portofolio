interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  tone?: 'light' | 'dark';
}

export default function SectionHeading({
  title,
  subtitle,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`relative pb-5 mb-10 sm:mb-14 ${className}`}>
      <div className="overflow-hidden">
        <h2
          data-anim="clip-up"
          style={{ '--anim-delay': '40ms' } as React.CSSProperties}
          className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p
          data-anim="blur"
          style={{ '--anim-delay': '140ms' } as React.CSSProperties}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-3xl"
        >
          {subtitle}
        </p>
      )}
      <span
        data-anim="line-draw"
        style={{ '--anim-delay': '100ms' } as React.CSSProperties}
        className="absolute inset-x-0 bottom-0 h-px bg-white/[0.15] block"
        aria-hidden="true"
      />
      {/* Sovereign gold accent bar */}
      <span
        data-anim="line-draw"
        style={{ '--anim-delay': '220ms' } as React.CSSProperties}
        className="absolute left-0 bottom-0 h-[2px] w-20 bg-[#c5a059] block"
        aria-hidden="true"
      />
    </div>
  );
}
