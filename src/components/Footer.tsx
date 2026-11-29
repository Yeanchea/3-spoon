import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../utils/menuLogic';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const navCopy = TRANSLATIONS[language].nav;
  const footerCopy = TRANSLATIONS[language].footer;
  const visitCopy = TRANSLATIONS[language].visit;

  return (
    <footer className="bg-[#141413] py-12 text-stone-300">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-6 md:flex-row md:items-start lg:px-10">
        <div className="max-w-md space-y-2">
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight text-white"
          >
            3spoon
          </a>
          <p className="text-sm text-stone-400 tabular-nums">
            <a
              href="tel:+85512447044"
              className="hover:text-white transition-colors"
            >
              +85512447044
            </a>{' '}
            /{' '}
            <a
              href="tel:+85515980980"
              className="hover:text-white transition-colors"
            >
              +85515980980
            </a>{' '}
            ·{' '}
            <a
              href="https://t.me/threespoon"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-stone-600 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
            >
              {footerCopy.telegram} (@threespoon)
            </a>{' '}
            · {footerCopy.hours}
          </p>
          <p className="text-xs leading-relaxed text-stone-400">
            {visitCopy.addressValue}{' '}
            <a
              href="https://maps.app.goo.gl/uZXcDY7trn8h6jHe6?g_st=atm"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-block text-stone-300 underline decoration-stone-600 underline-offset-4 hover:text-white hover:decoration-white transition-colors whitespace-nowrap"
            >
              {footerCopy.directions}
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-stone-400"
        >
          <a href="#menu" className="hover:text-white transition-colors">
            {navCopy.menu}
          </a>
          <a href="#philosophy" className="hover:text-white transition-colors">
            {navCopy.philosophy}
          </a>
          <a href="#kitchen" className="hover:text-white transition-colors">
            {navCopy.kitchen}
          </a>
          <a href="#visit" className="hover:text-white transition-colors">
            {navCopy.visit}
          </a>
        </nav>

        <p className="text-xs text-stone-500">
          {footerCopy.copyright(new Date().getFullYear())}
        </p>
      </div>
    </footer>
  );
}
