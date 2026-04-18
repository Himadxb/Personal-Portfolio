import { motion } from 'framer-motion';
import { BlurText } from './BlurText';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="aurora-bg relative min-h-screen flex flex-col items-center justify-center pt-16"
    >
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-brand/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        {/* Monospaced label */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 px-4 py-1.5 rounded-full font-mono text-xs tracking-[0.2em] uppercase
                     text-brand/80 bg-brand/10 dark:bg-brand/20 border border-brand/20"
        >
          Portfolio 2025
        </motion.div>

        {/* Name */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none mb-4
                       text-gray-900 dark:text-white">
          <BlurText text="Rajab Shahzad" delay={400} once />
        </h1>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="text-xl md:text-2xl font-semibold gradient-text mb-5"
        >
          Information Technology &amp; Creative Developer
        </motion.p>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Final-year IT student at Curtin University Dubai&nbsp;&nbsp;·&nbsp;&nbsp;Student Council President&nbsp;&nbsp;·&nbsp;&nbsp;
          Building at the intersection of technology, media, and people.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={() => scrollTo('projects')}
            className="px-8 py-3 rounded-full bg-brand hover:bg-brand-dark text-white font-semibold
                       shadow-lg shadow-brand/25 hover:shadow-brand/40 hover:-translate-y-0.5
                       transition-all duration-200"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="px-8 py-3 rounded-full bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/10
                       text-gray-800 dark:text-white font-semibold border border-gray-200 dark:border-white/15
                       hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-sm"
          >
            Get in Touch
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400 dark:text-gray-600 animate-float"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  );
};
