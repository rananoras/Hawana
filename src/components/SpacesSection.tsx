import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { DINING_SPACES, Language, UI_COPY } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface SpacesSectionProps {
  lang: Language;
  onBookSpace: (spaceName: string) => void;
}

export function SpacesSection({ lang, onBookSpace }: SpacesSectionProps) {
  const t = UI_COPY[lang].spaces;

  return (
    <section
      id="spaces"
      className="relative border-t border-white/10 bg-[#070907] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.2em] text-[#C99E4C]">{t.kicker}</p>
          <h2
            className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#F4EFE6]"
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9D998E]">{t.subtitle}</p>
        </div>

        {/* Staggered Editorial Gallery */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {DINING_SPACES.map((space, idx) => (
            <motion.article
              key={space.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: 0.75,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col ${idx === 1 ? 'lg:mt-12' : ''}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#141A14]">
                <ResilientImage
                  src={space.image}
                  alt={space.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  fallbackTitle={space.title[lang]}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070907]/80 via-transparent to-transparent"
                />
                <span className="absolute top-4 start-4 font-display text-lg text-[#E2C27D] tabular-nums">
                  {space.index}
                </span>
              </div>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-xs text-[#C99E4C]">{space.moment[lang]}</p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-normal text-[#F4EFE6]">
                    {space.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9D998E]">
                    {space.description[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-[#9D998E] tabular-nums">
                    {space.capacity[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookSpace(space.title[lang])}
                    className="inline-flex items-center gap-1 text-[#E2C27D] hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.bookSpace}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
