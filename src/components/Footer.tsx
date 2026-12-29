import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/55 bg-white/25 backdrop-blur-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-white/14 dark:bg-[#181b20]/42 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-colors duration-250">
      <div className="mx-auto max-w-[1320px] px-6 py-7 text-center text-sm text-slate-600 dark:text-[#9aa2aa] md:px-10">
        <p>{PROFILE.footerText}</p>
      </div>
    </footer>
  );
}
