import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, UI_COPY } from '../data/restaurantData';

interface HeaderProps {
  lang: Language;
  onReserveClick: () => void;
}

export function Header({ lang, onReserveClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#manifesto', label: t.nav.story },
    { href: '#essences', label: t.nav.essences },
    { href: '#spaces', label: t.nav.spaces },
    { href: '#concierge', label: t.nav.concierge },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#070907]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#070907]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-3xl text-[#F4EFE6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99E4C]"
        >
          {t.brand}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm text-[#9D998E]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-[#F4EFE6]/85 hover:text-[#F4EFE6] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99E4C]"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 inset-x-0 h-px origin-center scale-x-0 bg-[#C99E4C] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden md:inline-flex items-center justify-center border border-[#C99E4C]/70 bg-[#C99E4C]/10 px-5 py-2 text-xs font-medium text-[#F4EFE6] hover:bg-[#C99E4C] hover:text-[#070907] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99E4C]"
          >
            {t.nav.reserve}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center p-2 text-[#F4EFE6]"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-white/10 bg-[#070907]/95 backdrop-blur-lg px-6 py-6"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl text-[#F4EFE6] hover:text-[#C99E4C] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReserveClick();
                }}
                className="mt-2 w-full bg-[#C99E4C] px-5 py-3 text-sm font-medium text-[#070907]"
              >
                {t.nav.reserve}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
