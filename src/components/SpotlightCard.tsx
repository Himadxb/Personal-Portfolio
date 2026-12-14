import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

// Flat bordered panel with a light fade-in on scroll.
export const SpotlightCard = ({ children, className }: SpotlightCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.4 }}
    className={cn('spotlight-wrap glass-card', className)}
  >
    {children}
  </motion.div>
);
