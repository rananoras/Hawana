import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES, Language, UI_COPY } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface ManifestoSectionProps {
  lang: Language;
}

export function ManifestoSection({ lang }: ManifestoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.04]);
  const t = UI_COPY[lang].manifesto;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#070907] py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Poetic Illuminated Lines */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] text-[#C99E4C]"
            >
              {t.kicker}
            </motion.p>

            <div className="mt-8 space-y-4">
              {t.lines.map((line, idx) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0.15, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.25] ${
                    idx === t.lines.length - 1 ? 'italic text-[#E2C27D]' : 'text-[#F4EFE6]'
                  }`}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-12 border-t border-white/10 pt-6 text-xs tracking-wide text-[#9D998E]"
            >
              {t.footnote}
            </motion.p>
          </div>

          {/* Floating Unboxed Parallax Frame */}
          <div className="relative aspect-[3/4] overflow-hidden lg:col-span-5">
            <motion.div
              style={{ y: imgY, scale: imgScale }}
              className="h-[114%] w-full -mt-[7%] will-change-transform"
            >
              <ResilientImage
                src={IMAGES.elixirBar}
                alt="Hawana botanical smoked elixir"
                className="h-full w-full object-cover"
                fallbackTitle="هوانا"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070907]/75 via-transparent to-[#070907]/25"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
