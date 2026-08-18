import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { GradientButton } from '../ui/GradientButton';
import { Play, Check, Sparkles } from 'lucide-react';

export function InteractivityShowcase() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const [isDone, setIsDone] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [toggleActive, setToggleActive] = useState(false);

  return (
    <section id="interactivity" className="py-20 px-6 bg-surface/30 border-y border-border/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="Interactivity"
          title="Playful Widgets & Triggers"
          description="Click buttons, toggle knobs, and adjust sliders to see state transitions come to life instantaneously."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Confetti */}
          <GlassCard className="p-8 border border-border/20 flex flex-col justify-between min-h-[220px] transition-colors duration-300">
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
                Confetti Blast
              </h3>
              <p className="text-sm text-text-secondary mb-6 transition-colors duration-300">
                Triggers a canvas-confetti burst animation.
              </p>
            </div>
            <div>
              <GradientButton variant="pink" onClick={triggerConfetti} className="w-full sm:w-auto">
                <Sparkles className="w-4 h-4" />
                Launch Confetti
              </GradientButton>
            </div>
          </GlassCard>

          {/* Morphing */}
          <GlassCard className="p-8 border border-border/20 flex flex-col justify-between min-h-[220px] transition-colors duration-300">
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
                Shape Morphing
              </h3>
              <p className="text-sm text-text-secondary mb-6 transition-colors duration-300">
                Click to morph shape, colors, and layout text seamlessly.
              </p>
            </div>
            <div>
              <motion.button
                layout
                onClick={() => setIsDone(!isDone)}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary/50 ${
                  isDone
                    ? 'bg-emerald-500 hover:bg-emerald-600'
                    : 'bg-accent-primary hover:bg-accent-primary/95'
                }`}
              >
                <motion.div
                  layout
                  animate={{ rotate: isDone ? 360 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {isDone ? <Check className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </motion.div>
                <motion.span layout>{isDone ? 'Completed' : 'Initiate Task'}</motion.span>
              </motion.button>
            </div>
          </GlassCard>

          {/* Slider */}
          <GlassCard className="p-8 border border-border/20 flex flex-col justify-between min-h-[220px] transition-colors duration-300">
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
                Fluid Slider
              </h3>
              <p className="text-sm text-text-secondary mb-6 transition-colors duration-300">
                Drag the knob to interactively map values.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-text-secondary font-mono transition-colors duration-300">
                <span>Min: 0</span>
                <span className="text-accent-secondary font-bold">Value: {sliderValue}</span>
                <span>Max: 100</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-bg border border-border/10 appearance-none cursor-pointer accent-accent-secondary transition-colors duration-300"
              />
            </div>
          </GlassCard>

          {/* Toggle Switch */}
          <GlassCard className="p-8 border border-border/20 flex flex-col justify-between min-h-[220px] transition-colors duration-300">
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-2 transition-colors duration-300">
                Smooth Toggle Switch
              </h3>
              <p className="text-sm text-text-secondary mb-6 transition-colors duration-300">
                Knob slides using Framer Motion's layout mechanics.
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary transition-colors duration-300">
                Feature: {toggleActive ? 'Enabled' : 'Disabled'}
              </span>
              <button
                onClick={() => setToggleActive(!toggleActive)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                  toggleActive ? 'bg-accent-primary' : 'bg-bg border border-border/25'
                }`}
              >
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className={`w-6 h-6 rounded-full shadow-md ${
                    toggleActive ? 'bg-white' : 'bg-text-secondary'
                  }`}
                />
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
export default InteractivityShowcase;
