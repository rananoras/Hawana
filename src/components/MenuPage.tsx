import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
} from '../data/restaurantData';
import { GoldenDivider } from './GoldenDivider';
import { PageRoute } from './Header';
import { ResilientImage } from './ResilientImage';
import { RevealUp } from './RevealUp';

interface MenuPageProps {
  onNavigate: (route: PageRoute, note?: string) => void;
}

export function MenuPage({ onNavigate }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategory>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <div className="relative z-10 min-h-screen bg-[#060706] pt-28 pb-20 text-[#E6CA7D]">
      {/* Page Header Banner */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10 text-center">
        <RevealUp>
          <p className="text-xs uppercase tracking-[0.24em] text-[#DFBE7B]">
            Turkish · Lebanese · Worldwide Gastronomy
          </p>
        </RevealUp>
        <RevealUp delay={0.08}>
          <h1
            className="mt-3 font-display text-5xl sm:text-6xl font-normal text-[#F5E4AE]"
            style={{ textWrap: 'balance' }}
          >
            The Hawana Menu
          </h1>
        </RevealUp>
        <RevealUp delay={0.16}>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#EBDAA7]">
            Curated across Levantine mezze, charcoal-seared Anatolian grills, international mains, and signature lounge sweets. All prices in SAR; nutritional values shown per serving.
          </p>
        </RevealUp>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 border-b border-[#DFBE7B]/25 pb-6">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === 'all'
                ? 'bg-[#DFBE7B] text-[#060706]'
                : 'border border-[#DFBE7B]/35 text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE]'
            }`}
          >
            All Selections
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-[#DFBE7B] text-[#060706]'
                  : 'border border-[#DFBE7B]/35 text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Sections */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-16"
          >
            {visibleCategories.map((category, catIdx) => {
              const items = MENU_ITEMS.filter((i) => i.category === category.id);
              return (
                <div key={category.id}>
                  {catIdx > 0 && (
                    <div className="mb-14">
                      <GoldenDivider surface="black" />
                    </div>
                  )}

                  <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#DFBE7B]/25 pb-4 sm:flex-row sm:items-baseline">
                    <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#F5E4AE]">
                      {category.label}
                    </h2>
                    <span className="text-xs text-[#B69856]">{category.subtitle}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="flex items-start gap-5 border-b border-[#DFBE7B]/15 pb-6"
                      >
                        {item.image && (
                          <div className="h-24 w-24 shrink-0 overflow-hidden border border-[#DFBE7B]/25 bg-[#0C0D0B]">
                            <ResilientImage
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-cover"
                              fallbackTitle={item.name}
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-display text-2xl font-normal text-[#F5E4AE]">
                              {item.name}
                            </h3>
                            <span className="font-display text-xl font-medium text-[#DFBE7B] tabular-nums shrink-0">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#EBDAA7]">
                            {item.description}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2 text-xs text-[#B69856] tabular-nums">
                            <span>{item.calories}</span>
                            {item.dietary && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#DFBE7B]">{item.dietary}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Reservation Prompt */}
        <div className="border-t border-[#DFBE7B]/30 pt-12 text-center">
          <p className="font-display text-3xl text-[#F5E4AE]">
            Ready to experience Hawana?
          </p>
          <button
            type="button"
            onClick={() => onNavigate('reservations')}
            className="mt-5 bg-[#DFBE7B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#060706] hover:bg-[#F5E4AE] transition-colors"
          >
            Reserve Your Table
          </button>
        </div>
      </div>
    </div>
  );
}
