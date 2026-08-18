import { useState } from 'react';
import type { MouseEvent } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export function VisualEffectsShowcase() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  return (
    <section id="effects" className="py-20 px-6 max-w-6xl mx-auto">
      <SectionHeading
        badge="Visual Effects"
        title="Modern Aesthetics Showcase"
        description="Glow shadows, frosted glass panels, and interactive gradient grids reacting to hover cursor paths."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {/* Neon Glow Card */}
        <GlassCard
          glowColor="rgba(6, 182, 212, 0.2)"
          className="p-8 border border-border/20 flex flex-col justify-between h-[300px] transition-colors duration-300"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-accent-secondary to-accent-primary flex items-center justify-center font-bold text-white shadow-lg shadow-accent-secondary/30 mb-6">
              01
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
              Colored Neon Glows
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed transition-colors duration-300">
              Backdrop blurred boxes combined with saturated cyan and violet box shadows creating an authentic neon glow.
            </p>
          </div>
        </GlassCard>

        {/* Mouse Spotlight Card */}
        <div
          onMouseMove={handleMouseMove}
          className="relative group rounded-2xl bg-surface border border-border/20 overflow-hidden h-[300px] transition-colors duration-300"
        >
          <div
            className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(139, 92, 246, 0.15), transparent 40%)`,
            }}
          />
          <div className="relative z-10 p-8 flex flex-col justify-between h-full">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-accent-primary to-accent-tertiary flex items-center justify-center font-bold text-white shadow-lg shadow-accent-primary/30 mb-6">
                02
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
                Mouse Spotlight
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed transition-colors duration-300">
                Move your mouse inside this card to see a radial highlight gradient track your cursor in real-time.
              </p>
            </div>
          </div>
        </div>

        {/* Frosted Glass Card */}
        <GlassCard
          glowColor="rgba(236, 72, 153, 0.2)"
          className="p-8 border border-border/20 flex flex-col justify-between h-[300px] transition-colors duration-300"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-accent-tertiary to-accent-secondary flex items-center justify-center font-bold text-white shadow-lg shadow-accent-tertiary/30 mb-6">
              03
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
              Frosted Glass
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed transition-colors duration-300">
              Ultra-high background blur values (`backdrop-blur-md`) layering contents on top of glowing background nodes.
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
export default VisualEffectsShowcase;
