import { cn } from '../lib/utils';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const SectionReveal = ({ children, className }: SectionRevealProps) => (
  <div
    className={cn(className)}
  >
    {children}
  </div>
);

interface SectionBadgeProps {
  label: string;
  className?: string;
}

export const SectionBadge = ({ label, className }: SectionBadgeProps) => (
  <div
    className={cn('mb-3 text-xs font-semibold tracking-widest uppercase text-brand', className)}
  >
    {label}
  </div>
);
