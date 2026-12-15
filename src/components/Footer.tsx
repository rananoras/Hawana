import { HawanaCrest } from './HawanaCrest';
import { PageRoute } from './Header';
import { GOOGLE_MAPS_URL } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[#DFBE7B]/25 bg-[#060706] py-16 text-[#E6CA7D]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block"
            >
              <HawanaCrest className="!items-start" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EBDAA7]">
              Turkish, Lebanese, and Worldwide Luxury Dining in Saudi Arabia.
            </p>
            <div className="mt-5 space-y-1.5 text-xs text-[#C9AC67]">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#F5E4AE] transition-colors"
              >
                Riyadh · Hawana Sanctuary (View on Google Maps)
              </a>
              <p className="tabular-nums">Daily · 9:00 AM – 11:30 PM</p>
              <p>concierge@hawana-dining.com · +966 50 842 1900</p>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.2em] text-[#DFBE7B]">Explore</p>
            <nav className="mt-4 flex flex-col gap-3 text-sm text-[#EBDAA7]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="hover:text-[#F5E4AE] transition-colors"
              >
                Home
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="hover:text-[#F5E4AE] transition-colors"
              >
                About Us
              </a>
              <a
                href="/menu"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('menu');
                }}
                className="hover:text-[#F5E4AE] transition-colors"
              >
                Our Menu
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="hover:text-[#F5E4AE] transition-colors"
              >
                Contact Us
              </a>
              <a
                href="/reservations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('reservations');
                }}
                className="hover:text-[#F5E4AE] transition-colors"
              >
                Reservations
              </a>
            </nav>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="border border-[#DFBE7B] bg-[#DFBE7B]/12 px-6 py-2.5 text-xs tracking-wider text-[#E6CA7D] hover:bg-[#DFBE7B] hover:text-[#060706] transition-colors whitespace-nowrap shrink-0"
            >
              Reserve a Table
            </button>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-wider text-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
            >
              Directions via Google Maps →
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-[#DFBE7B]/15 pt-6 text-xs text-[#B69856]">
          © 2026 Hawana Restaurant Saudi Arabia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
