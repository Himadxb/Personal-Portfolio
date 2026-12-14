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
    className={cn('mb-3 text-xs font-mono tracking-widest uppercase text-brand', className)}
  >
    <span aria-hidden="true" className="text-gray-400 dark:text-gray-600 mr-1.5">//</span>
    {label}
  </motion.div>
);
