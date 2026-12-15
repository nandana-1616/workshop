import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: boolean;
}

export function GlowCard({
  children,
  className = '',
  delay = 0,
  hoverLift = true,
}: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      whileHover={hoverLift ? { y: -4 } : undefined}
      className={`glass-studio group relative rounded-2xl border border-white/10 transition-colors duration-300 hover:border-[#8B5CF6]/45 ${className}`}
    >
      {children}
    </motion.div>
  );
}
