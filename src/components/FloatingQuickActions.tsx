import { CalendarCheck, MapPin, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import { GOOGLE_MAPS_URL } from '../data/restaurantData';
import { PageRoute } from './Header';

interface FloatingQuickActionsProps {
  onNavigate: (route: PageRoute) => void;
}

export function FloatingQuickActions({ onNavigate }: FloatingQuickActionsProps) {
  return (
    <motion.div
      aria-label="Quick actions"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-3 sm:right-5 top-1/2 z-30 -translate-y-1/2 hidden md:flex flex-col items-end gap-3"
    >
      <button
        type="button"
        onClick={() => onNavigate('menu')}
        aria-label="Food Menu"
        className="group relative flex items-center justify-end"
      >
        <span className="pointer-events-none mr-3 translate-x-2 rounded-full bg-[#0B0E0A]/90 border border-white/15 px-3 py-1 text-[11px] font-light tracking-wider text-white opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 whitespace-nowrap">
          Food Menu
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/95 text-[#121611] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6D7B47] group-hover:text-white group-hover:border-[#6D7B47]">
          <UtensilsCrossed className="h-4 w-4" />
        </span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('reservations')}
        aria-label="Reserve a Table"
        className="group relative flex items-center justify-end"
      >
        <span className="pointer-events-none mr-3 translate-x-2 rounded-full bg-[#0B0E0A]/90 border border-white/15 px-3 py-1 text-[11px] font-light tracking-wider text-white opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 whitespace-nowrap">
          Reserve a Table
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/95 text-[#121611] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6D7B47] group-hover:text-white group-hover:border-[#6D7B47]">
          <CalendarCheck className="h-4 w-4" />
        </span>
      </button>

      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Google Maps Location"
        className="group relative flex items-center justify-end"
      >
        <span className="pointer-events-none mr-3 translate-x-2 rounded-full bg-[#0B0E0A]/90 border border-white/15 px-3 py-1 text-[11px] font-light tracking-wider text-white opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 whitespace-nowrap">
          Google Maps
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/95 text-[#121611] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6D7B47] group-hover:text-white group-hover:border-[#6D7B47]">
          <MapPin className="h-4 w-4" />
        </span>
      </a>
    </motion.div>
  );
}
