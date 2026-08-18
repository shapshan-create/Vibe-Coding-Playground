import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../lib/motion-variants';
import { GradientButton } from '../ui/GradientButton';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Background Neon Glow Nodes */}
      <div className="absolute inset-0 -z-10 bg-bg overflow-hidden transition-colors duration-300">
        <motion.div
          animate={{
            scale: [1, 1.25, 0.95, 1],
            x: [0, 60, -40, 0],
            y: [0, -40, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-accent-primary/15 blur-[90px]"
        />
        <motion.div
          animate={{
            scale: [1.15, 0.9, 1.2, 1.15],
            x: [0, -50, 50, 0],
            y: [0, 40, -40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-accent-secondary/15 blur-[100px]"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent-primary/10 text-accent-primary border border-accent-primary/20 backdrop-blur-sm transition-colors duration-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI-Driven Production Showcase
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black tracking-tight text-text-primary leading-tight md:leading-none max-w-3xl transition-colors duration-300"
          >
            Experience the Art of{" "}
            <span className="bg-gradient-to-r from-accent-primary via-accent-tertiary to-accent-secondary bg-clip-text text-transparent">
              Vibe Coding
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-base md:text-lg text-text-secondary max-w-2xl transition-colors duration-300"
          >
            A high-performance showcase website demonstrating fluid animations, premium layout designs, custom hooks, and dynamic glassmorphism. Built in one day.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
          >
            <GradientButton variant="primary" className="w-full sm:w-auto">
              Explore Showcase
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </GradientButton>
            <GradientButton variant="secondary" className="w-full sm:w-auto">
              Learn More
            </GradientButton>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-8 mt-12 text-xs md:text-sm text-text-secondary border-t border-border/20 pt-8 w-full justify-center transition-colors duration-300"
          >
            <div className="flex flex-col items-center">
              <span className="text-xl md:text-2xl font-bold text-text-primary transition-colors duration-300">
                <AnimatedCounter value={100} suffix="%" />
              </span>
              <span>AI Assisted</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xl md:text-2xl font-bold text-text-primary transition-colors duration-300">
                <AnimatedCounter value={60} suffix="fps" />
              </span>
              <span>Frame Rate</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xl md:text-2xl font-bold text-text-primary transition-colors duration-300">
                <AnimatedCounter value={24} suffix="h" />
              </span>
              <span>Build Time</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
export default Hero;
