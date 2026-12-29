import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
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
    <section className="mx-auto flex min-h-[calc(100vh-146px)] w-full max-w-[1320px] flex-col justify-center px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mb-10"
      >
        <h2 className="font-display text-3xl font-bold text-blue-700 dark:text-[#8fa9d4] md:text-4xl">
          Certifications
        </h2>
        <hr className="mt-4 border-slate-900/12 dark:border-white/10" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-[1040px] py-2">
        {/* Continuous vertical stitched thread matching Education section */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: 'top' }}
          className="pointer-events-none absolute bottom-0 left-[19px] top-0 w-[2px] md:left-1/2 md:-translate-x-1/2"
        >
          <div className="h-full w-full rounded-full bg-gradient-to-b from-blue-600/20 via-blue-600/60 to-blue-700/80 dark:from-[#7693c6]/20 dark:via-[#7693c6]/55 dark:to-[#8fa9d4]/80" />
          <div className="absolute inset-0 border-l-2 border-dashed border-white/65 dark:border-white/25" />
        </motion.div>

        <div className="space-y-8 md:space-y-10">
          {CERTIFICATIONS.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const isCurrent = Boolean(item.primary);

            return (
              <div
                key={item.id}
                className="relative grid grid-cols-1 items-center pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
              >
                {/* Stitch knot / node directly on the single thread */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 0.14 + idx * 0.12,
                    duration: 0.4,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="absolute left-[11px] top-1/2 z-10 flex h-[18px] w-[18px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-blue-600 bg-[#e4ebf3] shadow-[0_0_0_4px_rgba(37,99,235,0.16)] dark:border-[#8fa9d4] dark:bg-[#121417] dark:shadow-[0_0_0_4px_rgba(118,147,198,0.2)] md:left-1/2 md:-translate-x-1/2"
                >
                  <span
                    className={`h-2 w-2 rounded-full bg-blue-600 dark:bg-[#8fa9d4] ${
                      isCurrent ? 'animate-pulse' : ''
                    }`}
                  />
                </motion.div>

                {/* Horizontal stitch connector from thread to card (mobile) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[29px] top-1/2 z-0 h-0 w-[19px] -translate-y-1/2 border-t-2 border-dashed border-blue-600/60 dark:border-[#7693c6]/60 md:hidden"
                />

                {/* Horizontal stitch connector from thread to card (desktop) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 z-0 hidden h-0 w-[20px] -translate-y-1/2 border-t-2 border-dashed border-blue-600/60 dark:border-[#7693c6]/60 md:block ${
                    isLeft ? 'right-[calc(50%+8px)]' : 'left-[calc(50%+8px)]'
                  }`}
                />

                {/* Card: only photo, name, and date */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -18 : 18, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{
                    delay: 0.1 + idx * 0.12,
                    duration: 0.5,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`w-full ${
                    isLeft ? 'md:col-start-1' : 'md:col-start-2'
                  }`}
                >
                  <SectionCard className="flex flex-col gap-4">
                    {item.image && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(item)}
                        aria-label={`View ${item.title} full size`}
                        className="group relative w-full overflow-hidden rounded-xl border border-slate-900/10 bg-white dark:border-white/10 dark:bg-[#16191d] shadow-xs cursor-zoom-in"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="aspect-[4/3] w-full object-contain bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                    )}

                    <div>
                      <span className="mb-1.5 inline-block font-mono text-sm font-semibold text-blue-700 dark:text-[#8fa9d4] tabular-nums">
                        {item.date}
                      </span>
                      <h3 className="font-display text-xl font-semibold leading-snug text-slate-900 dark:text-[#f1f3f4]">
                        {item.title}
                      </h3>
                    </div>
                  </SectionCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* In-page full-size certificate lightbox */}
      <AnimatePresence>
        {selectedCert && (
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
