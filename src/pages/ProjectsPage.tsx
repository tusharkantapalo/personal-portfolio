import { motion } from 'framer-motion';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { SectionCard } from '../components/SectionCard';
import { ProjectPlate } from '../components/ProjectPlate';

function ProjectBlock({ project }: { project: ProjectItem }) {
  return (
    <SectionCard className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
      <div className="group relative w-full shrink-0 overflow-hidden rounded-xl border border-slate-900/10 dark:border-white/10 shadow-xs lg:w-[44%] xl:w-[46%]">
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <ProjectPlate
            variant={project.plateVariant}
            title={project.alt}
            aspect="wide"
            imageSrc={project.previewImage}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-white/60 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100 dark:bg-[#121417]/65">
          <a
            href={project.linkUrl}
            target="_blank"
            rel="noreferrer"
            className="font-ui rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.28)] transition-transform duration-200 hover:scale-105 hover:bg-blue-700 dark:bg-[#7693c6] dark:text-[#121417] dark:hover:bg-[#8fa9d4]"
          >
            {project.linkLabel}
          </a>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-[#f1f3f4] md:text-2xl">
          {project.title}
        </h3>
        <ol className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700 dark:text-[#d0d5da]">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>
        <div className="pt-2">
          <a
            href={project.linkUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-[#8fa9d4] dark:hover:text-[#a8bde0] transition-colors"
          >
            {project.linkLabel} →
          </a>
        </div>
      </div>
    </SectionCard>
  );
}

export function ProjectsPage() {
  return (
    <section className="mx-auto w-full max-w-[1320px] px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mb-8"
      >
        <h2 className="font-display text-3xl font-bold text-blue-700 dark:text-[#8fa9d4] md:text-4xl">
          Projects
        </h2>
        <hr className="mt-4 border-slate-900/10 dark:border-white/10" />
      </motion.div>

      <div className="flex flex-col gap-7">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 + idx * 0.08, duration: 0.48, ease: EASE_OUT_EXPO }}
          >
            <ProjectBlock project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
