import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory } from '../data/restaurantData';
import { PageRoute } from './Header';
import { ArchitecturalLine, RevealUp } from './MotionElements';
import { ResilientImage } from './ResilientImage';

interface MenuPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function MenuPage({ onNavigate }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategory>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-[#050605] pt-24 pb-20 text-white">
      <div className="border-b border-white/10 bg-[#0B0E0A] py-16 text-center">
        <RevealUp className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-light uppercase tracking-[0.26em] text-[#93A464]">
            Turkish · Lebanese · Worldwide Gastronomy
          </p>
          <h1
            className="mt-3 font-display text-5xl sm:text-6xl font-normal text-white"
            style={{ textWrap: 'balance' }}
          >
            Food Menu
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base font-light leading-relaxed text-white/70">
            Morning bakery flatbreads, cold &amp; hot mezze, oak charcoal grills, international dishes, and signature sweets. All prices in SAR; nutritional calories shown per serving.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-5 py-2 text-xs font-light tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-[#6D7B47] text-white'
                  : 'border border-white/15 text-white/75 hover:border-white/40 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-light tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-[#6D7B47] text-white'
                    : 'border border-white/15 text-white/75 hover:border-white/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </RevealUp>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 lg:px-10 space-y-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-16"
          >
            {visibleCategories.map((category) => {
              const items = MENU_ITEMS.filter((i) => i.category === category.id);
              return (
                <section key={category.id}>
                  <div className="mb-8 flex flex-col justify-between gap-2 border-b border-white/15 pb-4 sm:flex-row sm:items-baseline">
                    <h2 className="font-display text-3xl sm:text-4xl font-normal text-white">
                      {category.label}
                    </h2>
                    <span className="text-xs font-light text-[#93A464]">
                      {category.subtitle}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
                    {items.map((item, idx) => (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex items-start gap-5 border-b border-white/10 pb-6"
                      >
                        {item.image && (
                          <div className="h-24 w-24 shrink-0 overflow-hidden border border-white/10 bg-[#0D100C]">
                            <ResilientImage
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              fallbackTitle={item.name}
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-display text-2xl font-normal text-white">
                              {item.name}
                            </h3>
                            <span className="font-display text-xl font-normal text-[#D5DEC2] tabular-nums shrink-0">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-light leading-relaxed text-white/65">
                            {item.description}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2 text-xs font-light text-[#93A464] tabular-nums">
                            <span>{item.calories}</span>
                            {item.dietary && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{item.dietary}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </section>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <ArchitecturalLine />

        <RevealUp className="pt-4 text-center">
          <p className="font-display text-3xl text-white">
            Join us for lunch, dinner, or lounge service
          </p>
          <button
            type="button"
            onClick={() => onNavigate('reservations')}
            className="mt-5 rounded-full bg-[#6D7B47] px-8 py-3 text-xs font-light tracking-[0.18em] text-white hover:bg-[#7F8F54] transition-colors"
          >
            Reserve a Table
          </button>
        </RevealUp>
      </div>
    </div>
  );
}
