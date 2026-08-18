import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlassCard({ children, className, glowColor }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl bg-surface-glass border border-border/30 backdrop-blur-md overflow-hidden transition-all duration-300",
        className
      )}
      style={
        glowColor
          ? ({
              boxShadow: `0 0 40px -10px ${glowColor}`,
            } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
export default GlassCard;
