import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedDish, TRANSLATIONS } from '../i18n/translations';
import {
  DIETARY_FILTERS,
  filterMenuItems,
  formatDualCurrency,
  MENU_CATEGORIES,
  type DietaryFilter,
  type Language,
  type MenuCategory,
  type MenuItem,
} from '../utils/menuLogic';
import { DishVisual } from './DishVisual';

interface MenuSectionProps {
  language: Language;
  items: MenuItem[];
  onSelectDish: (item: MenuItem) => void;
}

type ViewMode = 'grid' | 'list';

const EASE = [0.16, 1, 0.3, 1] as const;

export function MenuSection({
  language,
  items,
  onSelectDish,
}: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategory>('All');
  const [dietary, setDietary] = useState<DietaryFilter>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const copy = TRANSLATIONS[language].menu;

  const filteredItems = useMemo(
    () => filterMenuItems(items, { category, dietary, query }),
    [items, category, dietary, query],
  );

  const hasActiveFilters =
    category !== 'All' || dietary !== 'All' || query.trim().length > 0;

  const resetFilters = () => {
    setCategory('All');
    setDietary('All');
    setQuery('');
  };

  return (
    <section
      id="menu"
      className="border-b border-stone-200 bg-[#F8F7F4] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="border-b border-stone-200 pb-8"
        >
          <p className="text-xs font-medium text-stone-500">{copy.kicker}</p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#141413] text-balance lg:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-base text-stone-600">
            {copy.lead}
          </p>
        </motion.div>

        {/* Category Tabs with Animated layoutId Indicator */}
        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={copy.heading}
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EFEDE8] p-1.5"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235] ${
                    isActive
                      ? 'text-white'
                      : 'text-stone-600 hover:text-[#141413]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuCategory"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-[#244235]"
                    />
                  )}
                  <span className="relative z-10">{copy.categories[cat]}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Animated View Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-72 sm:flex-none">
              <label htmlFor="menu-search" className="sr-only">
                {copy.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="h-11 w-full rounded-md border border-stone-300 bg-white pl-9 pr-9 text-sm text-[#141413] placeholder:text-stone-400 transition-colors duration-150 focus:border-[#244235] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={copy.clearSearchLabel}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 transition-colors hover:text-[#141413] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label={copy.gridLabel}
              className="inline-flex items-center rounded-md border border-stone-300 bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label={copy.gridLabel}
                aria-pressed={viewMode === 'grid'}
                className={`relative inline-flex h-9 items-center gap-1.5 rounded px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'text-white'
                    : 'text-stone-600 hover:text-[#141413]'
                }`}
              >
                {viewMode === 'grid' && (
                  <motion.span
                    layoutId="activeViewMode"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded bg-[#141413]"
                  />
                )}
                <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{copy.gridButton}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label={copy.listLabel}
                aria-pressed={viewMode === 'list'}
                className={`relative inline-flex h-9 items-center gap-1.5 rounded px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'list'
                    ? 'text-white'
                    : 'text-stone-600 hover:text-[#141413]'
                }`}
              >
                {viewMode === 'list' && (
                  <motion.span
                    layoutId="activeViewMode"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded bg-[#141413]"
                  />
                )}
                <List className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{copy.listButton}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dietary Filters with Animated layoutId + Live Count */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/80 pb-5">
          <div
            role="group"
            aria-label={copy.dietaryLabel}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 text-xs font-medium text-stone-500">
              {copy.dietaryLabel}
            </span>
            {DIETARY_FILTERS.map((tag) => {
              const active = dietary === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDietary(tag)}
                  className={`relative min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235] ${
                    active
                      ? 'border-[#141413] text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeDietaryFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[5px] bg-[#141413]"
                    />
                  )}
                  <span className="relative z-10">{copy.dietary[tag]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs text-stone-500 tabular-nums">
            <span>{copy.showingCount(filteredItems.length, items.length)}</span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-[#244235] underline underline-offset-4 hover:text-[#1B3329] cursor-pointer"
              >
                {copy.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Animated Menu Display (Grid or List) */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {filteredItems.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-stone-200 bg-white px-6 py-14 text-center"
              >
                <p className="font-display text-xl text-[#141413]">
                  {copy.emptyTitle}
                </p>
                <p className="mt-2 text-sm text-stone-600">{copy.emptyDesc}</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-md bg-[#244235] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3329] cursor-pointer"
                >
                  {copy.showAllPlates}
                </button>
              </motion.div>
            ) : viewMode === 'grid' ? (
              <motion.div
                key={`grid-${category}-${dietary}-${query}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
                data-testid="menu-grid"
              >
                {filteredItems.map((item, index) => {
                  const localized = getLocalizedDish(item, language);
                  const metadataLine = [
                    copy.categories[item.category],
                    ...item.dietary.map((tag) => copy.dietary[tag]),
                  ].join(' · ');

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{
                        y: -4,
                        transition: { duration: 0.18, ease: EASE },
                      }}
                      transition={{
                        duration: 0.28,
                        delay: Math.min(index * 0.025, 0.28),
                        ease: EASE,
                      }}
                      onClick={() => onSelectDish(item)}
                      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow duration-200 hover:border-stone-300 hover:shadow-lg"
                    >
                      <DishVisual
                        item={item}
                        language={language}
                        className="aspect-[4/3] w-full border-b border-stone-200/80"
                      />

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          {/* Zero-pill quiet metadata */}
                          <p className="text-xs font-medium text-stone-500">
                            {metadataLine}
                          </p>

                          <div className="mt-2 flex items-baseline justify-between gap-3">
                            <h3 className="font-display text-xl font-medium leading-snug text-[#141413] transition-colors duration-150 group-hover:text-[#244235]">
                              {localized.name}
                            </h3>
                            <span className="font-sans text-sm font-semibold text-[#141413] tabular-nums whitespace-nowrap shrink-0">
                              {formatDualCurrency(item.price)}
                            </span>
                          </div>

                          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 line-clamp-2">
                            {localized.description}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-end border-t border-stone-100 pt-4">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectDish(item);
                            }}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-medium text-[#141413] transition-all duration-150 group-hover:border-[#244235] group-hover:bg-[#244235] group-hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244235]"
                          >
                            <span>{copy.viewDetails}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key={`list-${category}-${dietary}-${query}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white"
                data-testid="menu-list"
              >
                {filteredItems.map((item, index) => {
                  const localized = getLocalizedDish(item, language);
                  const courseLabel =
                    language === 'km'
                      ? `${copy.courseLabel} ${item.courseNumber}`
                      : `Course ${item.courseNumber}`;
                  const metadataLine = [
                    courseLabel,
                    copy.categories[item.category],
                    ...item.dietary.map((tag) => copy.dietary[tag]),
                  ].join(' · ');

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: Math.min(index * 0.015, 0.22),
                        ease: EASE,
                      }}
                      onClick={() => onSelectDish(item)}
                      className="group flex cursor-pointer flex-col justify-between gap-4 p-6 transition-colors duration-150 hover:bg-[#F8F7F4]/80 md:flex-row md:items-center"
                    >
                      <div className="max-w-2xl space-y-1.5">
                        <p className="text-xs font-medium text-stone-500 tabular-nums">
                          {metadataLine}
                        </p>
                        <h3 className="font-display text-xl font-medium text-[#141413] transition-colors duration-150 group-hover:text-[#244235]">
                          {localized.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-stone-600">
                          {localized.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 md:justify-end shrink-0">
                        <span className="mr-2 font-sans text-sm font-semibold text-[#141413] tabular-nums whitespace-nowrap">
                          {formatDualCurrency(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectDish(item);
                          }}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-[#141413] transition-all duration-150 group-hover:border-[#244235] group-hover:bg-[#244235] group-hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{copy.detailsShort}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
