import { Language, UI_COPY } from '../data/restaurantData';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
  onReserveClick: () => void;
}

export function Footer({ lang, onToggleLang, onReserveClick }: FooterProps) {
  const t = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;
  const brand = UI_COPY[lang].brand;

  return (
    <footer className="border-t border-white/10 bg-[#050605] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-4xl text-[#F4EFE6]"
            >
              {brand}
            </a>
            <p className="mt-3 text-sm text-[#9D998E]">{t.tagline}</p>
            <div className="mt-6 space-y-1 text-xs text-[#9D998E]">
              <p>{t.address}</p>
              <p className="tabular-nums">{t.hours}</p>
              <p>{t.contact}</p>
            </div>
          </div>

          <div className="md:col-span-4">
            <nav className="flex flex-col gap-3 text-sm text-[#9D998E]">
              <a href="#manifesto" className="hover:text-[#F4EFE6] transition-colors">
                {nav.story}
              </a>
              <a href="#essences" className="hover:text-[#F4EFE6] transition-colors">
                {nav.essences}
              </a>
              <a href="#spaces" className="hover:text-[#F4EFE6] transition-colors">
                {nav.spaces}
              </a>
              <a href="#concierge" className="hover:text-[#F4EFE6] transition-colors">
                {nav.concierge}
              </a>
            </nav>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={onReserveClick}
              className="border border-[#C99E4C]/60 px-6 py-2.5 text-xs text-[#F4EFE6] hover:bg-[#C99E4C] hover:text-[#070907] transition-colors whitespace-nowrap shrink-0"
            >
              {nav.reserve}
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="text-xs tracking-wider text-[#E2C27D] hover:text-[#F4EFE6] transition-colors"
            >
              {lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#9D998E]/70">
          {t.copyright}
        </div>
      </div>
    </footer>
  );
}
