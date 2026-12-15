/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll } from 'motion/react';
import { ConciergeSection } from './components/ConciergeSection';
import { EssencesShowcase } from './components/EssencesShowcase';
import { Footer } from './components/Footer';
import { HawanaIconSection } from './components/HawanaIconSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import { ManifestoSection } from './components/ManifestoSection';
import { ReservationModal } from './components/ReservationModal';
import { SpacesSection } from './components/SpacesSection';
import { Language } from './data/restaurantData';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationNote, setReservationNote] = useState('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const openReservationWithNote = (note = '') => {
    setReservationNote(note);
    setReservationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[#070907] text-[#F4EFE6]"
      >
        {/* Top Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 inset-x-0 z-50 h-[2px] origin-right ltr:origin-left bg-[#C99E4C] pointer-events-none"
        />

        <IntroCurtain />

        <Header
          lang={lang}
          onReserveClick={() => openReservationWithNote('')}
        />

        <main>
          <HeroSection
            lang={lang}
            onToggleLang={handleToggleLang}
            onReserveClick={() => openReservationWithNote('')}
          />

          <ManifestoSection lang={lang} />

          <EssencesShowcase
            lang={lang}
            onReserveEssence={(title) => openReservationWithNote(title)}
          />

          <SpacesSection
            lang={lang}
            onBookSpace={(spaceName) => openReservationWithNote(spaceName)}
          />

          <HawanaIconSection
            lang={lang}
            onReserveIcon={(note) => openReservationWithNote(note)}
          />

          <ConciergeSection
            lang={lang}
            onBookPairing={(note) => openReservationWithNote(note)}
          />
        </main>

        <Footer
          lang={lang}
          onToggleLang={handleToggleLang}
          onReserveClick={() => openReservationWithNote('')}
        />

        <ReservationModal
          isOpen={reservationOpen}
          lang={lang}
          initialNote={reservationNote}
          onClose={() => setReservationOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
