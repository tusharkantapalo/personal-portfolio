import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import type { CertificationItem } from '../data/portfolio';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { SectionCard } from '../components/SectionCard';

export function CertificationsPage() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section className="mx-auto w-full max-w-[1320px] px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mb-8"
      >
        <h2 className="font-display text-3xl font-bold text-blue-700 dark:text-[#8fa9d4] md:text-4xl">
          Certifications
        </h2>
        <hr className="mt-4 border-slate-900/12 dark:border-white/10" />
      </motion.div>

      <div className="flex flex-col gap-7">
        {CERTIFICATIONS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.06 + idx * 0.08,
              duration: 0.48,
              ease: EASE_OUT_EXPO,
            }}
          >
            <SectionCard className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
              <div className="w-full shrink-0 lg:w-[44%] xl:w-[46%]">
                {item.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    aria-label={`View ${item.title} full size`}
                    className="group relative block w-full overflow-hidden rounded-xl border border-slate-900/10 bg-white dark:border-white/10 dark:bg-[#16191d] shadow-xs cursor-zoom-in"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-contain bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-slate-900/18 bg-white/45 text-slate-500 dark:border-white/18 dark:bg-white/[0.03] dark:text-[#9aa2aa]">
                    <Award className="h-9 w-9 text-blue-600/75 dark:text-[#8fa9d4]/75" />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      Certificate photo pending
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-2.5">
                <span className="inline-block font-mono text-sm font-semibold text-blue-700 dark:text-[#8fa9d4] tabular-nums">
                  {item.date}
                </span>
                <h3 className="font-display text-xl font-semibold leading-snug text-slate-900 dark:text-[#f1f3f4] md:text-2xl">
                  {item.title}
                </h3>
              </div>
            </SectionCard>
          </motion.div>
        ))}
      </div>

      {/* In-page full-size certificate lightbox */}
      <AnimatePresence>
        {selectedCert && selectedCert.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/25 bg-white shadow-2xl dark:bg-[#16191d]"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/75 text-white transition-colors hover:bg-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                referrerPolicy="no-referrer"
                className="max-h-[88vh] w-full object-contain bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
