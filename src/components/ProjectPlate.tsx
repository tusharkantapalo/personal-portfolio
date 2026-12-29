import type { ProjectItem } from '../data/portfolio';

interface ProjectPlateProps {
  variant: ProjectItem['plateVariant'];
  title: string;
  aspect?: 'wide' | 'card';
  imageSrc?: string;
}

export function ProjectPlate({ variant, title, aspect = 'card', imageSrc }: ProjectPlateProps) {
  const heightClass = aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  if (imageSrc) {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-xl bg-white dark:bg-[#16191d]`}>
        <img
          src={imageSrc}
          alt={title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  if (variant === 'sahay') {
    return (
      <div
        role="img"
        aria-label={`${title} interface schematic`}
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#eef2fb] via-[#f7f9fc] to-[#e4ecfa] dark:from-[#1b1f26] dark:via-[#16191d] dark:to-[#1d222b] p-5 md:p-7 flex flex-col justify-between select-none transition-colors duration-250`}
      >
        <div className="relative flex items-center justify-between border-b border-slate-900/10 dark:border-white/10 pb-3">
          <span className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-[#f1f3f4]">
            SAHAY AI
          </span>
          <span className="font-mono text-[11px] text-blue-700 dark:text-[#8fa9d4] tabular-nums">
            PCL-5 · 5-4-3-2-1
          </span>
        </div>

        <div className="relative grid grid-cols-12 gap-3 my-auto pt-3">
          <div className="col-span-7 space-y-2.5 rounded-lg border border-slate-900/8 bg-white/80 dark:border-white/10 dark:bg-white/[0.04] p-3.5 backdrop-blur-md">
            <div className="text-[11px] font-medium text-slate-700 dark:text-[#d0d5da]">
              Screening Symptom Clusters
            </div>
            <div className="space-y-2 pt-1">
              {[
                { label: 'Cluster B', pct: 'w-[72%]' },
                { label: 'Cluster C', pct: 'w-[48%]' },
                { label: 'Cluster D', pct: 'w-[64%]' },
                { label: 'Cluster E', pct: 'w-[54%]' },
              ].map((bar) => (
                <div key={bar.label} className="flex items-center gap-2.5">
                  <span className="w-16 font-mono text-[10px] text-slate-500 dark:text-[#9aa2aa]">
                    {bar.label}
                  </span>
                  <div className="h-1.5 flex-1 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
                    <div className={`h-full rounded-full bg-blue-600 dark:bg-[#7693c6] ${bar.pct}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="flex-1 rounded-lg border border-slate-900/8 bg-white/80 dark:border-white/10 dark:bg-white/[0.04] p-3 backdrop-blur-md flex flex-col justify-between">
              <span className="text-[11px] font-medium text-slate-700 dark:text-[#d0d5da]">
                Grounding
              </span>
              <div className="flex items-end gap-1.5 pt-2">
                {['5', '4', '3', '2', '1'].map((num) => (
                  <span
                    key={num}
                    className="flex-1 text-center font-mono text-xs font-medium text-blue-700 dark:text-[#8fa9d4] border-b border-blue-600/45 dark:border-[#7693c6]/45 pb-1 tabular-nums"
                  >
                    {num}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-blue-600/20 bg-blue-500/10 dark:border-[#7693c6]/25 dark:bg-[#7693c6]/10 px-3 py-2 flex items-center justify-between">
              <span className="text-[10px] font-medium text-slate-800 dark:text-[#e6eaee]">
                Tele-MANAS
              </span>
              <span className="font-mono text-[11px] font-semibold text-blue-700 dark:text-[#8fa9d4] tabular-nums">
                14416
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'billing') {
    return (
      <div
        role="img"
        aria-label={`${title} architecture schematic`}
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#eef2f8] via-[#f7f9fc] to-[#e6ecf6] dark:from-[#1b1f26] dark:via-[#16191d] dark:to-[#1c2128] p-5 md:p-7 flex flex-col justify-between select-none transition-colors duration-250`}
      >
        <div className="relative flex items-center justify-between border-b border-slate-900/10 dark:border-white/10 pb-3">
          <span className="font-mono text-xs font-medium text-slate-800 dark:text-[#e6eaee]">
            subscription_billing.py
          </span>
          <span className="font-mono text-[11px] text-slate-500 dark:text-[#9aa2aa]">
            SQLite · TDD
          </span>
        </div>

        <div className="relative grid grid-cols-3 gap-2.5 my-auto pt-3">
          {[
            { name: 'Plan', desc: 'ABC strategy' },
            { name: 'Discount', desc: 'Rule engine' },
            { name: 'Invoice', desc: 'Tax & totals' },
          ].map((node, i) => (
            <div
              key={node.name}
              className="rounded-lg border border-slate-900/8 bg-white/80 dark:border-white/10 dark:bg-white/[0.04] p-3 backdrop-blur-md flex flex-col justify-between gap-3"
            >
              <span className="font-mono text-[10px] font-medium text-blue-700 dark:text-[#8fa9d4] tabular-nums">
                0{i + 1}
              </span>
              <div>
                <div className="font-display text-xs font-semibold text-slate-900 dark:text-[#f1f3f4]">
                  {node.name}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-[#9aa2aa] mt-0.5">
                  {node.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative border-t border-slate-900/10 dark:border-white/10 pt-3 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-[#9aa2aa]">
          <span>Recurring cycle</span>
          <span className="text-blue-700 dark:text-[#8fa9d4] font-medium">
            Invoice → Payment → Active
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'hub') {
    return (
      <div
        role="img"
        aria-label={`${title} layout preview`}
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#eff3fa] via-[#f8fafc] to-[#e6edf8] dark:from-[#1b1f26] dark:via-[#16191d] dark:to-[#1d2128] p-5 md:p-7 flex flex-col justify-between select-none transition-colors duration-250`}
      >
        <div className="flex items-center justify-between border-b border-slate-900/10 dark:border-white/10 pb-3">
          <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-[#9aa2aa]">
            <span className="font-semibold text-slate-900 dark:text-[#f1f3f4]">Portfolio Hub</span>
            <span>About</span>
            <span>Projects</span>
            <span>Blog</span>
          </div>
          <span className="font-mono text-[11px] text-blue-700 dark:text-[#8fa9d4]">Netlify</span>
        </div>

        <div className="grid grid-cols-12 gap-4 my-auto pt-4 items-center">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-20 rounded-sm bg-blue-600/65 dark:bg-[#7693c6]/70" />
            <div className="h-4 w-4/5 rounded-sm bg-slate-800/80 dark:bg-white/75" />
            <div className="h-2 w-full rounded-sm bg-slate-400/45 dark:bg-white/25" />
            <div className="h-2 w-3/4 rounded-sm bg-slate-400/30 dark:bg-white/15" />
          </div>
          <div className="col-span-5 grid grid-cols-2 gap-2">
            <div className="aspect-square rounded-md border border-slate-900/8 bg-white/80 dark:border-white/10 dark:bg-white/[0.05]" />
            <div className="aspect-square rounded-md border border-slate-900/8 bg-white/80 dark:border-white/10 dark:bg-white/[0.05]" />
            <div className="col-span-2 h-8 rounded-md border border-blue-600/20 bg-blue-500/12 dark:border-[#7693c6]/25 dark:bg-[#7693c6]/15" />
          </div>
        </div>

        <div className="border-t border-slate-900/10 dark:border-white/10 pt-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-[#9aa2aa]">
          <span>Responsive grid · Mobile to Desktop</span>
          <span className="font-mono text-slate-600 dark:text-[#b4bcc4]">HTML · CSS · JS</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} layout preview`}
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#edf2fa] via-[#f7f9fc] to-[#e7edf7] dark:from-[#1b1f26] dark:via-[#16191d] dark:to-[#1d2229] p-5 md:p-7 flex flex-col justify-between select-none transition-colors duration-250`}
    >
      <div className="flex items-center justify-between border-b border-slate-900/10 dark:border-white/10 pb-3">
        <span className="font-display text-xs font-semibold text-slate-900 dark:text-[#f1f3f4]">
          Tusharkanta Palo
        </span>
        <span className="font-mono text-[11px] text-slate-500 dark:text-[#9aa2aa]">
          GitHub Pages
        </span>
      </div>

      <div className="grid grid-cols-12 gap-4 my-auto pt-3 items-center">
        <div className="col-span-8 space-y-2.5">
          <div className="font-mono text-[10px] font-medium text-blue-700 dark:text-[#8fa9d4]">
            Single-page edition
          </div>
          <div className="h-3.5 w-3/4 rounded-sm bg-slate-800/80 dark:bg-white/75" />
          <div className="h-2 w-full rounded-sm bg-slate-400/45 dark:bg-white/25" />
          <div className="h-2 w-2/3 rounded-sm bg-slate-400/30 dark:bg-white/15" />
          <div className="pt-1 flex gap-2">
            <div className="h-5 w-14 rounded bg-blue-600/80 dark:bg-[#7693c6]/80" />
            <div className="h-5 w-14 rounded border border-slate-400/35 bg-white/70 dark:border-white/20 dark:bg-white/[0.06]" />
          </div>
        </div>
        <div className="col-span-4 aspect-[4/5] rounded-lg border border-slate-900/10 bg-gradient-to-b from-blue-100/80 to-slate-200/70 dark:border-white/10 dark:from-[#262d3a] dark:to-[#1a1d20] flex items-end p-2">
          <div className="w-full h-1 rounded-full bg-slate-700/25 dark:bg-white/25" />
        </div>
      </div>

      <div className="border-t border-slate-900/10 dark:border-white/10 pt-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-[#9aa2aa]">
        <span>Scroll-frame canvas edition</span>
        <span className="font-mono text-slate-600 dark:text-[#b4bcc4]">Semantic HTML5</span>
      </div>
    </div>
  );
}
