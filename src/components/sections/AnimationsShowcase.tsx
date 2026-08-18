import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { staggerContainer, fadeInUp } from '../../lib/motion-variants';
import { Layers, Activity, Zap, Move } from 'lucide-react';

interface CardData {
  id: string;
  title: string;
  technique: string;
  description: string;
  icon: React.ReactNode;
  glow: string;
}

export function AnimationsShowcase() {
  const cards: CardData[] = [
    {
      id: 'stagger',
      title: 'Stagger Entry',
      technique: 'staggerChildren',
      description: 'Animate a list of child elements sequentially to create a flow effect.',
      icon: <Layers className="w-6 h-6 text-accent-primary" />,
      glow: 'rgba(139, 92, 246, 0.15)',
    },
    {
      id: 'scroll',
      title: 'Scroll-Triggered',
      technique: 'whileInView',
      description: 'Reveal layout segments dynamically as they scroll into the viewport.',
      icon: <Activity className="w-6 h-6 text-accent-secondary" />,
      glow: 'rgba(6, 182, 212, 0.15)',
    },
    {
      id: 'hover',
      title: 'Interactive Hover',
      technique: 'whileHover',
      description: 'Smoothly lift, scale, or glow card wrappers on cursor hover.',
      icon: <Zap className="w-6 h-6 text-accent-tertiary" />,
      glow: 'rgba(236, 72, 153, 0.15)',
    },
    {
      id: 'layout',
      title: 'Layout Shifts',
      technique: 'layoutId',
      description: 'Animate shape changes across layout containers seamlessly.',
      icon: <Move className="w-6 h-6 text-accent-primary" />,
      glow: 'rgba(124, 58, 237, 0.15)',
    },
  ];

  return (
    <section id="animations" className="py-20 px-6 max-w-6xl mx-auto">
      <SectionHeading
        badge="Animations"
        title="Fluid Motion Showcase"
        description="Framer Motion and CSS orchestrate seamless entrance and hover interactions to keep the experience lively."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {cards.map((card) => (
          <motion.div
            key={card.id}
            variants={fadeInUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="h-full"
          >
            <GlassCard
              glowColor={card.glow}
              className="p-6 h-full flex flex-col items-start gap-4 border border-border/20 transition-colors duration-300"
            >
              <div className="p-3 bg-bg/50 rounded-xl border border-border/10 transition-colors duration-300">
                {card.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-text-primary mb-1 transition-colors duration-300">
                  {card.title}
                </h3>
                <span className="inline-block text-[10px] font-mono px-2 py-0.5 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-md mb-3 transition-colors duration-300">
                  {card.technique}
                </span>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed transition-colors duration-300">
                  {card.description}
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
export default AnimationsShowcase;
