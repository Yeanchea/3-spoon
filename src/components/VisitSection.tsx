import { ArrowUpRight, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../utils/menuLogic';

interface VisitSectionProps {
  language: Language;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function VisitSection({ language }: VisitSectionProps) {
  const copy = TRANSLATIONS[language].visit;

  return (
    <section
      id="visit"
      className="border-b border-stone-200 bg-[#EFEDE8]/70 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Hospitality & Menu introduction */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-xs font-medium text-stone-500">
              {copy.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#141413] text-balance lg:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              {copy.lead}
            </p>
          </motion.div>

          {/* Right: Location, hours & direct contact card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-6 rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:grid-cols-2 sm:p-8">
              <div>
                <p className="text-xs font-medium text-stone-500">
                  {copy.phoneLabel}
                </p>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm font-medium text-[#141413] tabular-nums">
                  <a
                    href="tel:+85512447044"
                    className="underline decoration-stone-300 underline-offset-4 hover:text-[#244235] hover:decoration-[#244235] transition-colors"
                  >
                    +85512447044
                  </a>
                  <span aria-hidden="true" className="text-stone-400">
                    /
                  </span>
                  <a
                    href="tel:+85515980980"
                    className="underline decoration-stone-300 underline-offset-4 hover:text-[#244235] hover:decoration-[#244235] transition-colors"
                  >
                    +85515980980
                  </a>
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-stone-500">
                  {copy.telegramLabel}
                </p>
                <p className="mt-1.5">
                  <a
                    href="https://t.me/threespoon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] underline decoration-stone-300 underline-offset-4 transition-colors hover:text-[#244235] hover:decoration-[#244235]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#244235]" aria-hidden="true" />
                    <span>{copy.telegramHandle}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#244235]"
                      aria-hidden="true"
                    />
                  </a>
                </p>
              </div>

              <div className="border-t border-stone-200/80 pt-5 sm:col-span-2">
                <p className="text-xs font-medium text-stone-500">
                  {copy.addressLabel}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#141413]">
                  {copy.addressValue}
                </p>
                <p className="mt-2.5">
                  <a
                    href="https://maps.app.goo.gl/uZXcDY7trn8h6jHe6?g_st=atm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#244235] underline decoration-[#244235]/40 underline-offset-4 transition-colors hover:text-[#1B3329] hover:decoration-[#1B3329]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.mapCta}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </p>
              </div>

              <div className="border-t border-stone-200/80 pt-5">
                <p className="text-xs font-medium text-stone-500">
                  {copy.hoursLabel}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#141413] tabular-nums">
                  {copy.hoursValue}
                </p>
              </div>

              <div className="border-t border-stone-200/80 pt-5">
                <p className="text-xs font-medium text-stone-500">
                  {copy.diningLabel}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#141413]">
                  {copy.diningValue}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
