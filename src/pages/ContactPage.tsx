import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { SectionCard } from '../components/SectionCard';

export function ContactPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-146px)] max-w-[1320px] items-center justify-center px-6 py-12 md:px-10 md:py-16">
      <SectionCard className="w-full max-w-[500px] text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="font-display text-3xl font-bold text-blue-700 dark:text-[#8fa9d4]"
        >
          Contact
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mt-6 space-y-3 text-base text-slate-700 dark:text-[#d0d5da] tabular-nums"
        >
          <p>
            <a href="tel:+916371103045" className="hover:text-blue-700 dark:hover:text-[#8fa9d4] transition-colors">
              📞 {PROFILE.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-blue-700 dark:hover:text-[#8fa9d4] transition-colors">
              📩 {PROFILE.email}
            </a>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mt-7"
        >
          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`mailto:${PROFILE.email}`}
            className="glass-button inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-slate-900 hover:text-blue-700 dark:text-[#f1f3f4] dark:hover:text-[#8fa9d4] transition-colors"
          >
            Send Email
          </motion.a>
        </motion.div>
      </SectionCard>
    </section>
  );
}
