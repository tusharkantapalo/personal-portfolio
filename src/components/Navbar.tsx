import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export function Navbar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname === to);

  const mobileLinks = [...NAV_ITEMS, { label: 'Contact', to: '/contact' }];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-250 ${
        scrolled ? 'glass-nav-scrolled' : 'glass-nav'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1320px] items-center justify-between gap-6 px-6 md:px-10">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-[#f1f3f4] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
        >
          <span className="text-blue-600 dark:text-[#7693c6] mr-1.5">{PROFILE.monogram}</span>
          {PROFILE.name}
        </Link>

        {/* Primary Section Links */}
        <nav aria-label="Primary navigation" className="font-ui hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-blue-700 dark:text-[#8fa9d4]'
                    : 'text-slate-600 hover:text-blue-700 dark:text-[#a8b0b8] dark:hover:text-[#f1f3f4]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-blue-600 dark:bg-[#7693c6]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Theme Toggle, Contact CTA & Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative inline-flex h-8 w-[60px] shrink-0 items-center rounded-full glass-button p-1 cursor-pointer transition-colors"
          >
            {/* Track icons */}
            <span
              aria-hidden="true"
              className="pointer-events-none relative z-0 flex w-full items-center justify-between px-1"
            >
              <Sun className="h-3.5 w-3.5 text-slate-400/80 dark:text-[#7a8490]" />
              <Moon className="h-3.5 w-3.5 text-slate-400/80 dark:text-[#7a8490]" />
            </span>

            {/* Sliding thumb */}
            <motion.span
              initial={false}
              animate={{ x: theme === 'dark' ? 28 : 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 34 }}
              className={`absolute left-1 top-1 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-colors ${
                theme === 'dark'
                  ? 'bg-[#7693c6] text-[#121417]'
                  : 'bg-white text-blue-600'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </motion.span>
          </button>

          <Link
            to="/contact"
            className={`font-ui hidden lg:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
              pathname === '/contact'
                ? 'bg-blue-600 text-white shadow-sm dark:bg-[#7693c6] dark:text-[#121417]'
                : 'glass-button text-slate-800 hover:text-blue-700 dark:text-[#e6eaee] dark:hover:text-[#8fa9d4]'
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg glass-button text-slate-800 dark:text-[#e6eaee] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Frosted Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="font-ui lg:hidden border-t border-slate-900/8 bg-white/88 backdrop-blur-2xl shadow-[0_14px_34px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#16191d]/92 dark:shadow-[0_16px_38px_rgba(0,0,0,0.42)]"
          >
            <div className="mx-auto flex max-w-[1320px] flex-col px-6 py-3">
              {mobileLinks.map((item, idx) => {
                const active = isActive(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    <Link
                      to={item.to}
                      className={`flex min-h-[52px] items-center border-b border-slate-900/8 dark:border-white/8 last:border-b-0 text-lg font-medium transition-colors ${
                        active
                          ? 'text-blue-700 dark:text-[#8fa9d4]'
                          : 'text-slate-700 hover:text-blue-700 dark:text-[#c5cbd2] dark:hover:text-[#f1f3f4]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
