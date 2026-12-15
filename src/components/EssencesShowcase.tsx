import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, SIGNATURE_ESSENCES, UI_COPY } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface EssencesShowcaseProps {
  lang: Language;
  onReserveEssence: (title: string) => void;
}

export function EssencesShowcase({ lang, onReserveEssence }: EssencesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SIGNATURE_ESSENCES[activeIndex];
  const t = UI_COPY[lang].essences;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SIGNATURE_ESSENCES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SIGNATURE_ESSENCES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="essences"
      className="relative overflow-hidden border-t border-white/10 bg-[#0C100C] py-24 lg:py-36"
    >
      {/* Subtle Ambient Shifting Glow Matching Active Creation */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${current.ambientGlow}, transparent 68%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Selector Rail */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.2em] text-[#C99E4C]">{t.kicker}</p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4EFE6]"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9D998E]">{t.subtitle}</p>
          </div>

          {/* Editorial Selector Links (No Card Boxes) */}
          <div className="flex flex-wrap items-center gap-6 border-b border-white/10 pb-3">
            {SIGNATURE_ESSENCES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative pb-3 text-sm transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#E2C27D]' : 'text-[#9D998E] hover:text-[#F4EFE6]'
                  }`}
                >
                  <span className="tabular-nums opacity-60 me-1.5">{item.index}</span>
                  <span>{item.title[lang]}</span>
                  {active && (
                    <motion.span
                      layoutId="essence-underline"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute -bottom-px inset-x-0 h-[2px] bg-[#C99E4C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Split Editorial Stage */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Crossfade Zoom Media */}
          <div className="relative aspect-[4/3] overflow-hidden lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <ResilientImage
                  src={current.image}
                  alt={current.title[lang]}
                  className="h-full w-full object-cover"
                  fallbackTitle={current.title[lang]}
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C100C]/60 via-transparent to-transparent"
            />

            <div className="absolute bottom-5 end-5 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous"
                className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#070907]/75 backdrop-blur-sm text-[#F4EFE6] hover:border-[#C99E4C] hover:text-[#E2C27D] transition-colors"
              >
                <ChevronRight className="h-4 w-4 ltr:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next"
                className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#070907]/75 backdrop-blur-sm text-[#F4EFE6] hover:border-[#C99E4C] hover:text-[#E2C27D] transition-colors"
              >
                <ChevronLeft className="h-4 w-4 ltr:rotate-180" />
              </button>
            </div>
          </div>

          {/* Olfactory / Culinary Pyramid Details */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline justify-between gap-4 text-xs text-[#C99E4C]">
                  <span>{current.character[lang]}</span>
                  <span className="font-display text-2xl text-[#E2C27D] tabular-nums">
                    {current.price}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#F4EFE6]">
                  {current.title[lang]}
                </h3>

                <p className="mt-3 font-display text-xl italic leading-relaxed text-[#E2C27D]/90">
                  “{current.evocation[lang]}”
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#9D998E]">
                  {current.description[lang]}
                </p>

                {/* Sensory Pyramid (Top / Heart / Base) */}
                <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10 text-xs">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[#9D998E]">{t.topLabel}</span>
                    <span className="text-[#F4EFE6]">{current.pyramid.top[lang]}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[#9D998E]">{t.heartLabel}</span>
                    <span className="text-[#F4EFE6]">{current.pyramid.heart[lang]}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[#9D998E]">{t.baseLabel}</span>
                    <span className="text-[#F4EFE6]">{current.pyramid.base[lang]}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[#9D998E]">{t.pairingLabel}</span>
                    <span className="text-[#E2C27D]">{current.pairing[lang]}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onReserveEssence(current.title[lang])}
                  className="mt-8 w-full bg-[#C99E4C] py-3.5 text-sm font-medium text-[#070907] hover:bg-[#E2C27D] transition-colors duration-200"
                >
                  {t.cta}
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
