import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES } from '../data/restaurantData';
import { HawanaCrest } from './HawanaCrest';
import { ResilientImage } from './ResilientImage';

export type PageRoute =
  | 'home'
  | 'about'
  | 'menu'
  | 'contact'
  | 'reservations'
  | 'invitation-hawana';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

interface MenuSlideItem {
  route: PageRoute;
  label: string;
  subtitle: string;
  image: string;
}

const MENU_ITEMS: MenuSlideItem[] = [
  {
    route: 'home',
    label: 'Home',
    subtitle: 'Where Worldwide Cuisine Meets Luxury Dining',
    image: IMAGES.hero,
  },
  {
    route: 'menu',
    label: 'Our Menu',
    subtitle: 'Turkish, Lebanese & Worldwide Gastronomy',
    image: IMAGES.wildFig,
  },
  {
    route: 'about',
    label: 'About Us',
    subtitle: 'A Masterclass In Culinary Elegance',
    image: IMAGES.saffronNectar,
  },
  {
    route: 'contact',
    label: 'Contact Us',
    subtitle: 'Hawana Sanctuary · Riyadh, Saudi Arabia',
    image: IMAGES.elixirBar,
  },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const currentIdx = MENU_ITEMS.findIndex((item) => item.route === currentRoute);
    if (currentIdx >= 0) {
      setActiveSlideIndex(currentIdx);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, currentRoute]);

  useEffect(() => {
    if (!menuOpen) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % MENU_ITEMS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [menuOpen]);

  const handleNav = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  const activeSlide = MENU_ITEMS[activeSlideIndex] ?? MENU_ITEMS[0];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled || currentRoute !== 'home'
            ? 'bg-[#060706]/95 backdrop-blur-md border-b border-[#DFBE7B]/25'
            : 'bg-gradient-to-b from-[#060706]/95 via-[#060706]/55 to-transparent'
        }`}
      >
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-3 items-center gap-4 px-6 lg:px-10">
          {/* Zone 1 (Left): Hamburger + MENU Trigger */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="group inline-flex min-h-[44px] items-center gap-3.5 py-2 pr-3 text-[#E6CA7D] hover:text-[#F5E4AE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE7B]"
            >
              <span className="flex w-6 flex-col gap-[5px]" aria-hidden="true">
                <span className="h-[1.5px] w-full bg-current transition-transform duration-200 group-hover:translate-x-0.5" />
                <span className="h-[1.5px] w-full bg-current" />
                <span className="h-[1.5px] w-4/5 bg-current transition-all duration-200 group-hover:w-full" />
              </span>
              <span className="text-xs font-medium tracking-[0.24em]">MENU</span>
            </button>
          </div>

          {/* Zone 2 (Center): Centered Official Hawana Gold Crest */}
          <div className="flex items-center justify-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              aria-label="Hawana Home"
              className="inline-flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE7B]"
            >
              <HawanaCrest variant="compact" />
            </a>
          </div>

          {/* Zone 3 (Right): Single Primary Action */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => handleNav('reservations')}
              className="min-h-[40px] border border-[#DFBE7B]/75 bg-[#DFBE7B]/10 px-4 sm:px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#E6CA7D] hover:bg-[#DFBE7B] hover:text-[#060706] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE7B]"
            >
              Reserve Table
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Split Navigation Drawer with Image Slide */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-50 grid grid-cols-1 lg:grid-cols-12 bg-[#060706] text-[#E6CA7D] overflow-y-auto lg:overflow-hidden"
          >
            {/* Left Navigation Column */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col justify-between bg-[#060706] px-6 py-7 sm:px-10 lg:col-span-4 lg:py-10"
            >
              {/* Subtle Gold Botanical Corner Silhouette */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                fill="none"
                className="pointer-events-none absolute bottom-0 left-0 h-44 w-44 text-[#DFBE7B]/12"
              >
                <path
                  d="M12 178C36 125 74 86 128 62"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M32 152C12 122 10 88 26 56C44 82 48 118 32 152Z"
                  fill="currentColor"
                />
                <path
                  d="M64 128C48 96 54 58 84 30C94 64 88 102 64 128Z"
                  fill="currentColor"
                />
                <path
                  d="M84 134C108 118 142 118 170 132C142 148 110 150 84 134Z"
                  fill="currentColor"
                />
              </svg>

              {/* Top Close Action */}
              <div className="relative z-10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] items-center gap-3 py-2 pr-4 text-xs tracking-[0.22em] text-[#E6CA7D] hover:text-[#F5E4AE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE7B]"
                >
                  <X className="h-5 w-5" />
                  <span>CLOSE</span>
                </button>
              </div>

              {/* Navigation Items with Horizontal Dividers & Vertical Gold Line */}
              <nav
                aria-label="Drawer navigation"
                className="relative z-10 my-8 pr-6 sm:pr-8 border-r border-[#DFBE7B]/75"
              >
                <ul className="divide-y divide-[#DFBE7B]/15 border-t border-b border-[#DFBE7B]/15">
                  {MENU_ITEMS.map((item, idx) => {
                    const isCurrent = currentRoute === item.route;
                    const isHighlighted = activeSlideIndex === idx;
                    return (
                      <li key={item.route}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveSlideIndex(idx)}
                          onFocus={() => setActiveSlideIndex(idx)}
                          onClick={() => handleNav(item.route)}
                          className={`group flex w-full items-center justify-between py-6 text-center sm:text-right transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFBE7B] ${
                            isCurrent || isHighlighted
                              ? 'text-[#F5E4AE]'
                              : 'text-[#C9AC67] hover:text-[#F5E4AE]'
                          }`}
                        >
                          <span className="text-[11px] font-mono tracking-[0.2em] text-[#B69856] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-3xl sm:text-4xl font-normal tracking-wide whitespace-nowrap">
                            {item.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Bottom Quick Action */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFBE7B]/15 pt-5 text-xs">
                <button
                  type="button"
                  onClick={() => handleNav('reservations')}
                  className="text-[#E6CA7D] hover:text-[#F5E4AE] tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0"
                >
                  Reserve a Table
                </button>
                <span className="text-[#B69856] tracking-[0.14em] uppercase">
                  Riyadh · Saudi Arabia
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Image Slide Panel */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative min-h-[320px] lg:col-span-8 lg:h-full overflow-hidden bg-[#0B0C0A]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.route}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <ResilientImage
                    src={activeSlide.image}
                    alt={activeSlide.label}
                    className="h-full w-full object-cover object-center"
                    fallbackTitle={activeSlide.label}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060706]/95 via-[#060706]/35 to-[#060706]/50"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Slide Overlay Caption & Controls */}
              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:p-14">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div className="max-w-lg">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B] tabular-nums">
                      0{activeSlideIndex + 1} / 0{MENU_ITEMS.length} · Hawana Experience
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#F5E4AE]">
                      {activeSlide.label}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#EBDAA7]">
                      {activeSlide.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleNav(activeSlide.route)}
                      className="border border-[#DFBE7B] bg-[#DFBE7B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#060706] hover:bg-[#F5E4AE] transition-colors whitespace-nowrap shrink-0"
                    >
                      Open {activeSlide.label}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((prev) =>
                          prev === 0 ? MENU_ITEMS.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous slide"
                      className="flex h-10 w-10 items-center justify-center border border-[#DFBE7B]/40 bg-[#060706]/75 text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((prev) => (prev + 1) % MENU_ITEMS.length)
                      }
                      aria-label="Next slide"
                      className="flex h-10 w-10 items-center justify-center border border-[#DFBE7B]/40 bg-[#060706]/75 text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Slide Dots */}
                <div className="mt-6 flex items-center gap-2">
                  {MENU_ITEMS.map((item, idx) => (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`View ${item.label} slide`}
                      className={`h-1 transition-all duration-300 ${
                        idx === activeSlideIndex
                          ? 'w-10 bg-[#DFBE7B]'
                          : 'w-4 bg-[#DFBE7B]/30 hover:bg-[#DFBE7B]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
