import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES, SITE_COPY } from '../data/restaurantData';
import { HawanaCrest } from './HawanaCrest';
import { PageRoute } from './Header';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], ['0px', '36px']);

  const t = SITE_COPY.hero;

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#060706] px-6 pt-24 pb-16 text-center"
    >
      {/* Parallax Backdrop */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <ResilientImage
            src={IMAGES.hero}
            alt="Hawana Restaurant luxury dining room"
            className="h-full w-full object-cover object-center opacity-60"
            fallbackTitle="HAWANA"
          />
        </motion.div>
      </motion.div>

      {/* Pure Obsidian Black Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,7,6,0.58)_0%,rgba(6,7,6,0.95)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060706]/85 via-transparent to-[#060706]"
      />

      {/* Centered Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* Subtle Moving Solar Glow Behind Crest */}
        <motion.div
          animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 h-60 w-60 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(223,190,123,0.28) 0%, rgba(198,162,83,0.08) 52%, transparent 75%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <HawanaCrest />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#DFBE7B]"
        >
          {t.kicker}
        </motion.p>

        <h1
          className="mt-4 font-display font-normal leading-[1.08] text-[#F5E4AE]"
          style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', textWrap: 'balance' }}
        >
          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            {t.headline}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#EBDAA7]"
        >
          {t.subcopy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => onNavigate('reservations')}
            className="bg-[#DFBE7B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#060706] hover:bg-[#F5E4AE] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.primaryCta}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="border border-[#DFBE7B]/50 bg-[#060706]/65 backdrop-blur-sm px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.secondaryCta}
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Cue */}
      <a
        href="#about-us"
        className="absolute bottom-6 z-10 inline-flex items-center gap-2 text-xs tracking-widest text-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
      >
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
        <span>Scroll to discover</span>
      </a>
    </section>
  );
}
