import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { KITCHEN_IMAGE_URL, PHILOSOPHY_STEPS_BY_LANG } from '../data/menuData';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../utils/menuLogic';

interface PhilosophySectionProps {
  language: Language;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PhilosophySection({ language }: PhilosophySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const copy = TRANSLATIONS[language].philosophy;
  const steps = PHILOSOPHY_STEPS_BY_LANG[language];
  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <section
      id="philosophy"
      className="border-b border-stone-200 bg-[#EFEDE8]/60 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 3-course story switcher */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium text-stone-500">
                {copy.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#141413] text-balance lg:text-4xl">
                {copy.heading}
              </h2>

              {/* Step selector tabs */}
              <div
                role="tablist"
                aria-label={copy.tablistLabel}
                className="mt-8 flex flex-wrap gap-2 border-b border-stone-300/80 pb-3"
              >
                {steps.map((step, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235] ${
                        isActive
                          ? 'text-white'
                          : 'text-stone-600 hover:text-[#141413]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="philosophyActiveTab"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md bg-[#244235]"
                        />
                      )}
                      <span className="relative z-10 tabular-nums">
                        {step.index}. {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated step content */}
              <div className="mt-7 min-h-[210px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${language}-${activeStep.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="space-y-4"
                  >
                    <p className="font-mono text-xs text-[#244235] tabular-nums">
                      {activeStep.temperature}
                    </p>
                    <h3 className="font-display text-2xl font-medium leading-snug text-[#141413] text-balance">
                      {activeStep.headline}
                    </h3>
                    <p className="text-base leading-relaxed text-stone-600">
                      {activeStep.summary}
                    </p>
                    <p className="border-t border-stone-300/70 pt-4 text-sm leading-relaxed text-stone-600">
                      {activeStep.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right: Open kitchen documentary photography */}
          <motion.div
            id="kitchen"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-stone-200 bg-[#EFEDE8] shadow-sm transition-shadow duration-300 hover:shadow-md lg:aspect-auto lg:h-full lg:min-h-[420px]">
              {!imgFailed ? (
                <img
                  src={KITCHEN_IMAGE_URL}
                  alt={copy.photoAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <p className="font-display text-xl text-[#141413]">
                    {copy.photoTitle}
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6">
                <p className="font-display text-lg text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  {copy.photoTitle}
                </p>
                <p className="mt-1 text-xs text-white/85">{copy.photoDesc}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
