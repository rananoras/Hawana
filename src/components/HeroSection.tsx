import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const backdropScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const foregroundOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex h-screen min-h-[640px] w-full flex-col items-center justify-end overflow-hidden bg-[#000000] px-6 pb-12 text-center"
    >
      {/* Full-Viewport Luxury Table Backdrop matching Screenshot 1 with Scroll Parallax */}
      <motion.div
        style={{ y: backdropY, scale: backdropScale }}
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 overflow-hidden"
      >
        <ResilientImage
          src={IMAGES.heroTable}
          alt="Hawana luxury sage velvet and marble dining table in Riyadh"
          className="h-full w-full object-cover object-center"
          fallbackTitle="HAWANA"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/80"
        />
      </motion.div>

      {/* Exact Lower-Center Translucent Pill Bar + Circular Down Arrow */}
      <motion.div
        style={{ opacity: foregroundOpacity }}
        className="relative z-10 flex flex-col items-center gap-7"
      >
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-full bg-[#121412]/72 backdrop-blur-md px-8 sm:px-20 py-3.5 shadow-2xl"
        >
          <h1 className="font-sans text-sm sm:text-base font-light tracking-wide text-white">
            Where Worldwide Cuisine Meets Luxury Dining
          </h1>
        </motion.div>

        <motion.a
          href="#about-story"
          aria-label="Scroll down"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { duration: 0.65, delay: 0.4 },
            y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-white/95 hover:border-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronDown className="h-4 w-4 stroke-[1.5]" />
        </motion.a>
      </motion.div>
    </section>
  );
}
