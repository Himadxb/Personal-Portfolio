import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const SectionReveal = ({ children, className, delay = 0 }: SectionRevealProps) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    className={cn(className)}
  >
    {children}
  </motion.div>
);

interface SectionBadgeProps {
  label: string;
  className?: string;
}

export const SectionBadge = ({ label, className }: SectionBadgeProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className={cn(
      'inline-block mb-4 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-widest uppercase',
      'bg-brand/10 dark:bg-brand/20 text-brand border border-brand/20',
      className
    )}
  >
    {label}
  </motion.div>
);
