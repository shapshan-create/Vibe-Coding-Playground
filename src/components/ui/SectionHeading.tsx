import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  badge?: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ title, badge, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col items-center text-center max-w-2xl mx-auto mb-16", className)}>
      {badge && (
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent-primary/10 text-accent-primary border border-accent-primary/20 mb-4 tracking-wide uppercase">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight mb-4 transition-colors duration-300">
        {title}
      </h2>
      {description && (
        <p className="text-text-secondary text-sm md:text-base leading-relaxed transition-colors duration-300">
          {description}
        </p>
      )}
    </div>
  );
}
export default SectionHeading;
