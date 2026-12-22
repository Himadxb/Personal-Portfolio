import { cn } from '../lib/utils';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const SectionReveal = ({ children, className }: SectionRevealProps) => (
  <div className={cn(className)}>{children}</div>
);
