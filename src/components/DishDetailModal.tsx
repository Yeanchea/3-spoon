import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedDish, TRANSLATIONS } from '../i18n/translations';
import { formatDualCurrency, type Language, type MenuItem } from '../utils/menuLogic';
import { DishVisual } from './DishVisual';

interface DishDetailModalProps {
  language: Language;
  item: MenuItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function DishDetailModal({
  language,
  item,
  onClose,
  onPrev,
  onNext,
}: DishDetailModalProps) {
  const copy = TRANSLATIONS[language].modal;
  const menuCopy = TRANSLATIONS[language].menu;

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  const localized = item ? getLocalizedDish(item, language) : null;

  return (
    <AnimatePresence>
      {item && localized && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-stone-200 bg-[#F8F7F4] shadow-xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white/95 text-[#141413] shadow-sm transition-colors hover:bg-stone-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
            >
              <X className="h-4 w-4" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <DishVisual
                    item={item}
                    language={language}
                    className="aspect-[4/3] h-full w-full sm:aspect-auto sm:min-h-[340px]"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <p className="text-xs font-medium text-stone-500 tabular-nums">
                      {[
                        language === 'km'
                          ? `${menuCopy.courseLabel} ${item.courseNumber}`
                          : `Course ${item.courseNumber}`,
                        menuCopy.categories[item.category],
                        copy.prepLabel(item.prepMinutes),
                      ].join(' · ')}
                    </p>

                    <h3
                      id="dish-modal-title"
                      className="mt-2 pr-8 font-display text-2xl font-medium text-[#141413]"
                    >
                      {localized.name}
                    </h3>

                    <p className="mt-1 text-lg font-semibold text-[#244235] tabular-nums">
                      {formatDualCurrency(item.price)}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-stone-700">
                      {localized.description}
                    </p>

                    <div className="mt-5 border-t border-stone-200 pt-4">
                      <p className="text-xs font-medium text-stone-500">
                        {copy.ingredientsLabel}
                      </p>
                      <p className="mt-1 text-sm text-[#141413]">
                        {localized.ingredients.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-medium text-stone-500">
                        {copy.pairingLabel}
                      </p>
                      <p className="mt-1 text-sm text-stone-700">
                        {localized.pairingNote}
                      </p>
                    </div>

                    {item.dietary.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-medium text-stone-500">
                          {copy.dietaryLabel}
                        </p>
                        <p className="mt-1 text-sm text-stone-700">
                          {item.dietary
                            .map((tag) => menuCopy.dietary[tag])
                            .join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3 border-t border-stone-200 pt-5">
                    <div className="flex items-center gap-2">
                      {onPrev && (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={onPrev}
                          aria-label={copy.prevDish}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-300 bg-white text-[#141413] transition-colors hover:bg-stone-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </motion.button>
                      )}
                      {onNext && (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={onNext}
                          aria-label={copy.nextDish}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-300 bg-white text-[#141413] transition-colors hover:bg-stone-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </motion.button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-stone-300 bg-white px-5 py-2 text-sm font-medium text-[#141413] transition-colors hover:bg-stone-100 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
                    >
                      {copy.closeButton}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
