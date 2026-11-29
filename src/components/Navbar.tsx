import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../utils/menuLogic';

interface NavbarProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  onVisitClick: () => void;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'km', label: 'ខ្មែរ' },
];

export function Navbar({
  language,
  onLanguageChange,
  onVisitClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 16);
  });

  const copy = TRANSLATIONS[language].nav;

  const navLinks = [
    { label: copy.menu, href: '#menu' },
    { label: copy.philosophy, href: '#philosophy' },
    { label: copy.kitchen, href: '#kitchen' },
    { label: copy.visit, href: '#visit' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleVisit = () => {
    setMobileOpen(false);
    onVisitClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-stone-200/80 bg-[#F8F7F4]/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_20px_-10px_rgba(20,20,19,0.12)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6 lg:gap-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244235]"
        >
          3spoon
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-stone-600"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-stone-600 transition-colors duration-150 hover:text-[#141413] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#244235] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244235]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + 1 primary action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={copy.languageLabel}
            className="inline-flex items-center rounded-md border border-stone-300 bg-white p-0.5 shrink-0"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onLanguageChange(option.code)}
                  aria-pressed={active}
                  className={`relative inline-flex min-h-[36px] items-center justify-center rounded px-2.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235] sm:px-3 ${
                    active
                      ? 'text-white'
                      : 'text-stone-600 hover:text-[#141413]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeLanguagePill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded bg-[#244235]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onClick={handleVisit}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#244235] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B3329] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
          >
            {copy.visitCta}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.closeMenuLabel : copy.openMenuLabel}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-200 bg-white text-[#141413] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#244235]/80"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-stone-200 bg-[#F8F7F4] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#141413] hover:bg-stone-200/50"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleVisit}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#244235] px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
              >
                {copy.visitCta}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
