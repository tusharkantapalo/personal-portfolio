import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface SectionCardProps {
  children: ReactNode;
  className?: string;
}

export function SectionCard({ children, className = '' }: SectionCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      className={`glass-panel rounded-[28px] p-7 sm:p-9 ${className}`}
    >
      {children}
    </motion.div>
  );
}
