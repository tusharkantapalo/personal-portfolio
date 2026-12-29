import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ProfilePortraitProps {
  className?: string;
}

export function ProfilePortrait({ className = '' }: ProfilePortraitProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
      className={`mx-auto w-full max-w-[360px] ${className}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="glass-panel relative aspect-[4/5] w-full overflow-hidden rounded-[32px]"
      >
        {/* Solid in light mode; rectangular edge-diffused fade in dark mode */}
        <img
          src={PROFILE.portraitPath}
          alt={PROFILE.name}
          referrerPolicy="no-referrer"
          className="portrait-rect-fade relative h-full w-full scale-[1.02] object-cover object-top"
        />
      </motion.div>
    </motion.div>
  );
}
