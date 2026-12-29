import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { SectionCard } from '../components/SectionCard';

export function SkillsPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-146px)] w-full max-w-[1320px] flex-col justify-center px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mb-8"
      >
        <h2 className="font-display text-3xl font-bold text-blue-700 dark:text-[#8fa9d4] md:text-4xl">
          Skills
        </h2>
        <hr className="mt-4 border-slate-900/10 dark:border-white/10" />
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.06 + catIdx * 0.07,
              duration: 0.45,
              ease: EASE_OUT_EXPO,
            }}
            className={category.fullWidth ? 'md:col-span-2 lg:col-span-4' : 'h-full'}
          >
            <SectionCard className="h-full">
              <h3 className="mb-4 font-display text-xl font-semibold text-blue-700 dark:text-[#8fa9d4]">
                {category.title}
              </h3>

              {category.horizontal ? (
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-base text-slate-700 dark:text-[#d0d5da]">
                  {category.items.map((item, idx) => (
                    <li key={`${category.title}-${item}`} className="flex items-center gap-6">
                      <span>{item}</span>
                      {idx < category.items.length - 1 && (
                        <span aria-hidden="true" className="text-blue-600/50 dark:text-[#7693c6]/60">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-[#d0d5da]">
                  {category.items.map((item) => (
                    <li key={`${category.title}-${item}`} className="relative pl-5">
                      <span aria-hidden="true" className="absolute left-0 text-blue-600 dark:text-[#7693c6]">
                        ▹
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
