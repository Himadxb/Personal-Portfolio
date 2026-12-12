import { motion } from 'framer-motion';
import { BlurText } from './BlurText';
import { Particles } from './Particles';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-16 overflow-hidden
                 bg-[#080810] dark:bg-[#080810]"
    >
      {/* Particles background layer */}
      <div className="absolute inset-0 z-0">
        <Particles
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleColors={['#6366f1', '#a78bfa', '#818cf8']}
          moveParticlesOnHover={false}
          particleHoverFactor={1}
          alphaParticles={false}
          particleBaseSize={100}
          sizeRandomness={1}
          cameraDistance={20}
          disableRotation={false}
        />
      </div>

      {/* Radial gradient overlay to fade edges */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(8,8,16,0.85) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        {/* Monospaced label */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 px-4 py-1.5 rounded-full font-mono text-xs tracking-[0.2em] uppercase
                     text-brand/80 bg-brand/10 border border-brand/20"
        >
          IT Graduate 2026
        </motion.div>

        {/* Name */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none mb-4 text-white">
          <BlurText text="Rajab Shahzad" delay={400} once />
        </h1>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="text-xl md:text-2xl font-semibold gradient-text mb-5"
        >
          Cybersecurity, Network &amp; DevSecOps
        </motion.p>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          BSc IT graduate (High Distinction) from Curtin University Dubai. I audit and harden
          systems, test them for weak spots and build secure software. Three Cisco CCNAs, plus a
          DevSecOps and full-stack background.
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
            className="px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white font-semibold
                       border border-white/15 hover:-translate-y-0.5 transition-all duration-200
                       backdrop-blur-sm"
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600 animate-float z-10"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  );
};
