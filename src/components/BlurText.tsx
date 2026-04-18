import { motion, type Variants } from 'framer-motion';
import { cn } from '../lib/utils';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  once?: boolean;
}

export const BlurText = ({ text, delay = 0, className, once = true }: BlurTextProps) => {
  const words = text.split(' ');

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay / 1000,
      },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: 16, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-40px' }}
      className={cn('inline-flex flex-wrap gap-[0.3em]', className)}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={child} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};
