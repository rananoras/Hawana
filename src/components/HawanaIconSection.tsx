import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, Language, MENU_ITEMS, MenuItem, UI_COPY } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface HawanaIconSectionProps {
  lang: Language;
  onReserveIcon: (note: string) => void;
}

type CategoryFilter = 'all' | MenuItem['category'];

export function HawanaIconSection({ lang, onReserveIcon }: HawanaIconSectionProps) {
  const [menuExpanded, setMenuExpanded] = useState(false);
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const tIcon = UI_COPY[lang].icon;
  const tMenu = UI_COPY[lang].menu;

  const filteredItems =
    filter === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === filter);

  const filterKeys: CategoryFilter[] = ['all', 'earth', 'hearth', 'elixir', 'sweet'];

  return (
    <section
      id="icon"
      className="relative border-t border-white/10 bg-[#0C100C] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Dramatic Statement Centerpiece (Mirrors Selva Icon) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[16/10] overflow-hidden lg:col-span-6"
          >
            <ResilientImage
              src={IMAGES.saffronNectar}
              alt={tIcon.title}
              className="h-full w-full object-cover"
              fallbackTitle={tIcon.title}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C100C]/60 via-transparent to-transparent"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs tracking-[0.2em] text-[#C99E4C]">{tIcon.kicker}</p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#F4EFE6]"
              style={{ textWrap: 'balance' }}
            >
              {tIcon.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9D998E]">
              {tIcon.subtitle}
            </p>

            <div className="mt-8 flex items-baseline gap-4 border-t border-b border-white/10 py-5">
              <span className="font-display text-3xl text-[#E2C27D] tabular-nums">
                {tIcon.priceValue}
              </span>
              <span className="text-xs text-[#9D998E]">{tIcon.priceLabel}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onReserveIcon(tIcon.title)}
                className="bg-[#C99E4C] px-7 py-3.5 text-sm font-medium text-[#070907] hover:bg-[#E2C27D] transition-colors whitespace-nowrap shrink-0"
              >
                {tIcon.ctaReserve}
              </button>

              <button
                type="button"
                onClick={() => setMenuExpanded((prev) => !prev)}
                aria-expanded={menuExpanded}
                className="inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-sm text-[#F4EFE6] hover:border-[#C99E4C] hover:text-[#E2C27D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{tIcon.ctaMenu}</span>
                {menuExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Expandable Full Tasting Menu Drawer Inside Section */}
        <AnimatePresence>
          {menuExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16 border-t border-white/15 pt-12"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs tracking-[0.2em] text-[#C99E4C]">{tMenu.kicker}</p>
                  <h3 className="mt-2 font-display text-3xl font-normal text-[#F4EFE6]">
                    {tMenu.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {filterKeys.map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilter(key)}
                      className={`px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        filter === key
                          ? 'bg-[#C99E4C] text-[#070907] font-medium'
                          : 'border border-white/15 text-[#9D998E] hover:text-[#F4EFE6]'
                      }`}
                    >
                      {tMenu.filters[key]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 divide-y divide-white/10 border-t border-b border-white/10 md:grid-cols-2 md:divide-y-0 md:gap-x-12">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-baseline justify-between gap-6 border-b border-white/10 py-5"
                  >
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-sm text-[#C99E4C] tabular-nums">
                          {item.courseNumber}
                        </span>
                        <h4 className="font-display text-2xl font-normal text-[#F4EFE6]">
                          {item.name[lang]}
                        </h4>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#9D998E]">
                        {item.description[lang]}
                      </p>
                      <p className="mt-1.5 text-[11px] text-[#E2C27D]/75">
                        {item.dietary[lang]}
                      </p>
                    </div>
                    <span className="font-display text-xl text-[#E2C27D] tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
