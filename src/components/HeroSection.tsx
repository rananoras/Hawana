import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES, Language, UI_COPY } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onToggleLang: () => void;
  onReserveClick: () => void;
}

export function HeroSection({
  lang,
  onToggleLang,
  onReserveClick,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], ['0px', '40px']);

  const t = UI_COPY[lang].hero;

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#070907] px-6 pt-20 pb-12 text-center"
    >
      {/* Fullscreen Slow Ken-Burns + Scroll Parallax Backdrop */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <ResilientImage
            src={IMAGES.hero}
            alt={t.title}
            className="h-full w-full object-cover object-center"
            fallbackTitle={t.title}
          />
        </motion.div>
      </motion.div>

      {/* Atmospheric Jungle Vignette & Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,9,7,0.42)_0%,rgba(7,9,7,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070907]/70 via-transparent to-[#070907]"
      />

      {/* Centered Editorial Hero */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm tracking-[0.2em] text-[#E2C27D]"
        >
          {t.kicker}
        </motion.p>

        <h1 className="mt-5 overflow-hidden font-display text-7xl sm:text-8xl lg:text-9xl font-normal leading-none text-[#F4EFE6]">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="block pb-2"
          >
            {t.title}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl italic font-normal text-[#E2C27D]"
          style={{ textWrap: 'balance' }}
        >
          {t.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#F4EFE6]/80"
        >
          {t.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#essences"
            className="bg-[#C99E4C] px-8 py-3.5 text-sm font-medium text-[#070907] hover:bg-[#E2C27D] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.ctaPrimary}
          </a>
          <button
            type="button"
            onClick={onReserveClick}
            className="border border-white/25 bg-[#070907]/45 backdrop-blur-sm px-7 py-3.5 text-sm text-[#F4EFE6] hover:border-[#C99E4C] hover:text-[#E2C27D] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.ctaSecondary}
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Atmospheric Controls: Scroll Cue + Language Switcher */}
      <div className="absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 text-xs text-[#9D998E]">
        <a
          href="#manifesto"
          className="inline-flex items-center gap-2 hover:text-[#E2C27D] transition-colors"
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#C99E4C]" />
          </motion.span>
          <span>{t.scrollHint}</span>
        </a>

        <button
          type="button"
          onClick={onToggleLang}
          className="tracking-wider text-[#E2C27D] hover:text-[#F4EFE6] transition-colors"
        >
          {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>
    </section>
  );
}
