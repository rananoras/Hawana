import { GOOGLE_MAPS_URL, OFFICIAL_LOGO_PATH } from '../data/restaurantData';
import { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#000000] py-16 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block"
            >
              <img
                src={OFFICIAL_LOGO_PATH}
                alt="Hawana Restaurant"
                referrerPolicy="no-referrer"
                className="h-24 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-white/65">
              Where Worldwide Cuisine Meets Luxury Dining. Authentic Turkish, Lebanese, and international gastronomy in Riyadh, Saudi Arabia.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-light uppercase tracking-[0.2em] text-[#92B079]">
              Pages
            </p>
            <nav className="mt-4 grid grid-cols-2 gap-3 text-sm font-light text-white/75">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="hover:text-white transition-colors"
              >
                Home
              </a>
              <a
                href="/menu"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('menu');
                }}
                className="hover:text-white transition-colors"
              >
                Our Menu
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="hover:text-white transition-colors"
              >
                About Us
              </a>
              <a
                href="/catering"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catering');
                }}
                className="hover:text-white transition-colors"
              >
                Catering
              </a>
              <a
                href="/reservations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('reservations');
                }}
                className="hover:text-white transition-colors"
              >
                Reservations
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="hover:text-white transition-colors"
              >
                Contact Us
              </a>
            </nav>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-light uppercase tracking-[0.2em] text-[#92B079]">
              Contact Us
            </p>
            <div className="mt-4 space-y-2 text-sm font-light text-white/75">
              <p className="tabular-nums">Telephone: +966 50 842 1900</p>
              <p className="tabular-nums">Daily: 9:00 AM – 11:30 PM</p>
              <p>concierge@hawana-dining.com</p>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 text-xs uppercase tracking-[0.14em] text-[#92B079] hover:text-white transition-colors"
              >
                Riyadh · Google Maps →
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-5 md:col-span-2 md:items-end">
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="rounded-full bg-[#668336] px-6 py-2.5 text-xs font-light tracking-wider text-white hover:bg-[#7A9B43] transition-colors whitespace-nowrap shrink-0"
            >
              Reserve a Table
            </button>

            <button
              type="button"
              onClick={() => onNavigate('catering')}
              className="text-xs font-light tracking-wider text-white/70 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Event Reservation →
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs font-light text-white/45">
          © 2026 All Rights Reserved · Hawana Restaurant Saudi Arabia
        </div>
      </div>
    </footer>
  );
}
