import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'pink';
}

export function GradientButton({
  children,
  className,
  variant = 'primary',
  ...props
}: GradientButtonProps) {
  const gradients = {
    primary: 'from-accent-primary to-accent-secondary shadow-accent-primary/20',
    secondary: 'from-accent-secondary to-accent-primary shadow-accent-secondary/20',
    pink: 'from-accent-tertiary to-accent-primary shadow-accent-tertiary/20',
  };

  return (
    <button
      className={cn(
        "relative px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-accent-primary/50 disabled:opacity-50 disabled:pointer-events-none overflow-hidden group",
        gradients[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
}
export default GradientButton;
