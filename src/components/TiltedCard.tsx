import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface TiltedCardProps {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
}

export const TiltedCard = ({ children, className, tiltStrength = 10 }: TiltedCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * tiltStrength;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -tiltStrength;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: isHovered
          ? `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
        transition: isHovered ? 'transform 0.1s ease' : 'transform 0.4s ease',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setTilt({ x: 0, y: 0 }); }}
      className={cn('glass-card will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
};
