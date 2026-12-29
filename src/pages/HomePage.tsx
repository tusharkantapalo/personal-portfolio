import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolio';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';
import { ProfilePortrait } from '../components/ProfilePortrait';
import { SectionCard } from '../components/SectionCard';

export function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-12 px-6 py-12 md:gap-16 md:px-10 md:py-16">
      {/* Hero */}
      <section className="grid min-h-[68vh] w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 lg:col-span-7">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5, ease: EASE_OUT_EXPO }}
            className="font-display text-2xl font-semibold text-blue-600 dark:text-[#7693c6] md:text-3xl"
          >
            {PROFILE.greeting}
          </motion.h3>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55, ease: EASE_OUT_EXPO }}
            className="glass-name font-display text-[clamp(2.8rem,6.5vw,4.9rem)] font-bold leading-[1.04] tracking-tight"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.19, duration: 0.55, ease: EASE_OUT_EXPO }}
            className="font-display text-[clamp(1.25rem,2.6vw,2rem)] font-semibold leading-snug text-slate-700 dark:text-[#c5cbd2]"
          >
            {PROFILE.role}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.55, ease: EASE_OUT_EXPO }}
            className="max-w-[60ch] pt-1 text-base leading-[1.85] text-slate-600 dark:text-[#b4bcc4] md:text-[17px]"
          >
            {PROFILE.heroParagraph}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.5, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-button rounded-full px-7 py-3.5 text-sm font-semibold text-slate-800 dark:text-[#e6eaee] transition-colors hover:text-blue-700 dark:hover:text-[#8fa9d4]"
            >
              GitHub
            </motion.a>
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-button rounded-full px-7 py-3.5 text-sm font-semibold text-slate-800 dark:text-[#e6eaee] transition-colors hover:text-blue-700 dark:hover:text-[#8fa9d4]"
            >
              LinkedIn
            </motion.a>
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="font-ui inline-flex rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.28),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-colors hover:bg-blue-700 dark:bg-[#7693c6] dark:text-[#121417] dark:shadow-[0_10px_24px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)] dark:hover:bg-[#8fa9d4]"
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <ProfilePortrait />
        </div>
      </section>

      {/* About Me — frosted glass panel spread across the page */}
      <Reveal className="w-full pb-6">
        <SectionCard>
          <h2 className="font-display text-2xl font-bold text-blue-700 dark:text-[#8fa9d4] md:text-3xl">
            {ABOUT_CONTENT.title}
          </h2>
          <hr className="my-5 border-slate-900/10 dark:border-white/10" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            <p className="text-base leading-[1.85] text-slate-700 dark:text-[#d0d5da]">
              I am <strong className="font-semibold text-slate-900 dark:text-[#f1f3f4]">TUSHARKANTA PALO</strong>, a B.Tech student in Computer Science and Engineering (CSE) at Silicon Institute of Technology, Bhubaneswar, Odisha.
            </p>
            {ABOUT_CONTENT.moreParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-[1.85] text-slate-700 dark:text-[#d0d5da]">
                {paragraph}
              </p>
            ))}
          </div>
        </SectionCard>
      </Reveal>
    </div>
  );
}
