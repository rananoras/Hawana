import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, OFFICIAL_LOGO_PATH } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export type PageRoute =
  | 'home'
  | 'about'
  | 'menu'
  | 'catering'
  | 'reservations'
  | 'contact';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

interface DrawerItem {
  route: PageRoute;
  label: string;
  image: string;
}

const DRAWER_ITEMS: DrawerItem[] = [
  { route: 'about', label: 'About Us', image: IMAGES.conservatory },
  { route: 'menu', label: 'Food Menu', image: IMAGES.mezzeFeast },
  { route: 'catering', label: 'Catering', image: IMAGES.cateringBanquet },
  { route: 'reservations', label: 'Reservations', image: IMAGES.heroTable },
  { route: 'contact', label: 'Contact Us', image: IMAGES.charcoalGrills },
  { route: 'home', label: 'Home', image: IMAGES.conservatory },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    setActiveSlideIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % DRAWER_ITEMS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [menuOpen]);

  const handleNav = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  const activeSlide = DRAWER_ITEMS[activeSlideIndex] ?? DRAWER_ITEMS[0];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#000000]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-black/75 via-black/30 to-transparent'
        }`}
      >
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-3 items-center gap-4 px-6 lg:px-10">
          {/* Left: Hamburger + MENU */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="group inline-flex min-h-[44px] items-center gap-4 py-2 pr-3 text-white/95 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span className="flex w-7 flex-col gap-[6px]" aria-hidden="true">
                <span className="h-[1px] w-full bg-current transition-transform duration-300 group-hover:translate-x-1" />
                <span className="h-[1px] w-full bg-current" />
                <span className="h-[1px] w-full bg-current" />
              </span>
              <span className="text-xs font-light tracking-[0.28em]">MENU</span>
            </button>
          </div>

          {/* Center: Centered Brand Logo */}
          <div className="flex items-center justify-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              aria-label="Hawana Home"
              className="inline-flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <img
                src={OFFICIAL_LOGO_PATH}
                alt="Hawana Restaurant"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain"
              />
            </a>
          </div>

          {/* Right: Minimal Text Action */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => handleNav('reservations')}
              className="min-h-[40px] py-2 pl-3 text-xs font-light tracking-[0.16em] text-white/90 hover:text-[#92B079] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Reserve Table
            </button>
          </div>
        </div>
      </header>

      {/* Exact Split Navigation Overlay matching Screenshot 2 */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-50 grid grid-cols-1 lg:grid-cols-12 bg-[#040504] text-white overflow-y-auto lg:overflow-hidden"
          >
            {/* Left Dark Column (~31%) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col justify-between bg-[#040504] px-6 py-7 sm:px-10 lg:col-span-4 lg:py-9"
            >
              {/* Bottom-left Painted Dark Botanical Palm Leaf */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 220 220"
                fill="none"
                animate={{ rotate: [-1.2, 1.2, -1.2] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-0 left-0 h-52 w-52 origin-bottom-left text-[#3E5535]/60"
              >
                <path
                  d="M6 210C45 140 90 92 164 62"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M28 175C8 138 6 95 26 52C48 92 50 138 28 175Z"
                  fill="currentColor"
                />
                <path
                  d="M64 148C46 110 52 65 88 26C98 68 92 114 64 148Z"
                  fill="currentColor"
                />
                <path
                  d="M94 146C124 128 164 130 198 148C164 166 126 168 94 146Z"
                  fill="currentColor"
                />
                <path
                  d="M62 184C98 182 138 190 168 208C134 214 96 208 62 184Z"
                  fill="currentColor"
                />
              </motion.svg>

              {/* Top Close Button */}
              <div className="relative z-10 flex items-center">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="group inline-flex min-h-[44px] items-center gap-3 py-2 pr-4 text-xs font-light tracking-[0.26em] text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#668336]"
                >
                  <X className="h-6 w-6 stroke-[1.25] transition-transform duration-300 group-hover:rotate-90" />
                  <span>CLOSE</span>
                </button>
              </div>

              {/* Right-Aligned Vertical Links bounded by Thin Sage-Olive Line */}
              <nav
                aria-label="Drawer navigation"
                className="relative z-10 my-auto py-8 pr-6 sm:pr-8"
              >
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 top-4 bottom-4 w-[1px] origin-top bg-[#668336]"
                />

                <ul className="space-y-4">
                  {DRAWER_ITEMS.map((item, idx) => {
                    const isCurrent = currentRoute === item.route;
                    const isActive = activeSlideIndex === idx;
                    return (
                      <motion.li
                        key={item.route}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.06 + idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="text-right"
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActiveSlideIndex(idx)}
                          onFocus={() => setActiveSlideIndex(idx)}
                          onClick={() => handleNav(item.route)}
                          className={`inline-block py-1 text-right font-sans text-lg sm:text-xl font-light tracking-[0.06em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#668336] whitespace-nowrap ${
                            isCurrent || isActive
                              ? 'text-white -translate-x-1'
                              : 'text-white/70 hover:text-white hover:-translate-x-1'
                          }`}
                        >
                          {item.label}
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="relative z-10 h-6" />
            </motion.div>

            {/* Right Clean Unobstructed Full-Height Photo Slider (~69%) matching Screenshot 2 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative min-h-[340px] lg:col-span-8 lg:h-full overflow-hidden bg-[#0A0C0A]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeSlide.route}-${activeSlideIndex}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 5.5, ease: 'easeOut' },
                  }}
                  className="absolute inset-0"
                >
                  <ResilientImage
                    src={activeSlide.image}
                    alt={activeSlide.label}
                    className="h-full w-full object-cover object-center"
                    fallbackTitle={activeSlide.label}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
