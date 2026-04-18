import { AuroraBackground } from './AuroraBackground';
import { BlurText } from './BlurText';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto"
      >
        <div className="mb-4">
          <BlurText 
            text="Rajab Shahzad" 
            delay={300} 
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white"
          />
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-xl md:text-3xl font-light text-white/80 mb-6 tracking-wide"
        >
          Information Technology & Creative Developer
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="text-sm md:text-base text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Final-year IT student at Curtin University Dubai | Student Council President | Building at the intersection of technology, media, and people.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </AuroraBackground>
  );
};
