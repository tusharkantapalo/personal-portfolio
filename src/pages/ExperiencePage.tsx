import { motion } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { SectionCard } from '../components/SectionCard';

export function ExperiencePage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-146px)] w-full max-w-[1320px] flex-col justify-center px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mb-8"
      >
        <h2 className="font-display text-3xl font-bold text-blue-700 dark:text-[#8fa9d4] md:text-4xl">
          Experiences
        </h2>
        <hr className="mt-4 border-slate-900/10 dark:border-white/10" />
      </motion.div>

      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2">
        {EXPERIENCES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 + idx * 0.09, duration: 0.48, ease: EASE_OUT_EXPO }}
            className="h-full"
          >
            <SectionCard className="flex h-full flex-col gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold leading-snug text-slate-900 dark:text-[#f1f3f4]">
                  {item.title}
                </h3>
                <h5 className="mt-2 text-sm font-medium text-slate-500 dark:text-[#9aa2aa]">
                  {item.dateLabel}
                </h5>
              </div>

              <div className="space-y-3 border-t border-slate-900/10 dark:border-white/10 pt-4">
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-[1.85] text-slate-700 dark:text-[#d0d5da]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {item.points && (
                <ol className="list-disc space-y-2.5 pl-5 pt-1 text-[15px] leading-relaxed text-slate-700 dark:text-[#d0d5da]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ol>
              )}
            </SectionCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
