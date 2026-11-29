import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE_URL } from '../data/menuData';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../utils/menuLogic';

interface HeroSectionProps {
  language: Language;
  onExploreMenu: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const heroContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE },
  },
};

export function HeroSection({
  language,
  onExploreMenu,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const copy = TRANSLATIONS[language].hero;

  return (
    <section id="top" className="border-b border-stone-200 bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1280px] px-6 py-7 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Choreographed editorial entrance */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col justify-between lg:col-span-6 lg:py-4"
          >
            <div>
              <motion.p
                variants={heroItem}
                className="text-xs font-medium tracking-wider text-stone-500"
              >
                {copy.eyebrow}
              </motion.p>

              <motion.h1
                variants={heroItem}
                className="mt-3 font-display text-[clamp(2.125rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#141413] text-balance"
              >
                {copy.headline}
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 lg:mt-6 lg:text-[17px]"
              >
                {copy.lead}
              </motion.p>

              <motion.div
                variants={heroItem}
                className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 lg:mt-8"
              >
                <motion.button
                  type="button"
                  onClick={onExploreMenu}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#244235] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-150 hover:bg-[#1B3329] hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
                >
                  <span>{copy.exploreCta}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>
              </motion.div>
            </div>

            <motion.div
              variants={heroItem}
              className="mt-6 border-t border-stone-200 pt-4 text-sm text-stone-600 lg:mt-10 lg:pt-6"
            >
              <p className="font-medium text-[#141413]">{copy.serviceTitle}</p>
              <p className="mt-1 text-stone-600">{copy.serviceDesc}</p>
            </motion.div>
          </motion.div>

          {/* Right column: Architectural dining room photography with hover depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.975, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-stone-200 bg-[#EFEDE8] shadow-sm transition-shadow duration-300 hover:shadow-md lg:aspect-auto lg:h-full lg:min-h-[460px]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt={copy.photoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <p className="font-display text-2xl text-[#141413]">
                    3spoon
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-6">
                <p className="text-xs font-medium text-white/90 transition-transform duration-300 group-hover:translate-x-0.5">
                  {copy.photoCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column info strip with staggered reveal */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.06,
                delayChildren: 0.24,
              },
            },
          }}
          className="mt-10 grid grid-cols-2 gap-4 border-t border-stone-200 pt-8 md:grid-cols-4 lg:gap-8"
        >
          {copy.highlights.map((item) => (
            <motion.div
              key={item.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.36, ease: EASE },
                },
              }}
              className="space-y-1"
            >
              <p className="text-xs font-medium text-stone-500">{item.label}</p>
              <p className="text-sm font-semibold text-[#141413] tabular-nums">
                {item.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
