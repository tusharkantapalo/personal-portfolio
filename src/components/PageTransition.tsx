import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface PageTransitionProps {
  children: ReactNode;
  direction?: number;
}

export function PageTransition({ children, direction = 1 }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: direction * 18, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -14, x: direction * -14, filter: 'blur(3px)' }}
      transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      className="relative z-10 w-full flex-1"
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-accent pointer-events-none"
    />
  );
}
