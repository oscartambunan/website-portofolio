interface TechBadgeProps {
  name: string;
  variant?: 'default' | 'accent';
}

export default function TechBadge({ name, variant = 'default' }: TechBadgeProps) {
  const variantStyles = {
    default:
      'bg-[#1e354d] text-slate-200 border-[#355577]',
    accent:
      'bg-[#1f3d5e] text-sky-200 border-[#3f6894]',
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md border
        transition-colors duration-200
        ${variantStyles[variant]}
      `}
    >
      {name}
    </span>
  );
}
