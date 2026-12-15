/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { ContactUsPage } from './components/ContactUsPage';
import { Footer } from './components/Footer';
import { GoldenDivider } from './components/GoldenDivider';
import { Header, PageRoute } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeNarrativeSections } from './components/HomeNarrativeSections';
import { IntroCurtain } from './components/IntroCurtain';
import { InvitationPage } from './components/InvitationPage';
import { MenuPage } from './components/MenuPage';
import { ReservationsPage } from './components/ReservationsPage';
import { SolarAura } from './components/SolarAura';

function resolveRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/about') return 'about';
  if (path === '/menu') return 'menu';
  if (path === '/contact') return 'contact';
  if (path === '/reservations') return 'reservations';
  if (path === '/invitation-hawana' || window.location.hash === '#/invitation-hawana') {
    return 'invitation-hawana';
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(resolveRouteFromLocation);
  const [reservationNote, setReservationNote] = useState('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (target: PageRoute, note = '') => {
    const targetPath = target === 'home' ? '/' : `/${target}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    if (note) setReservationNote(note);
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div dir="ltr" className="relative min-h-screen bg-[#060706] text-[#E6CA7D]">
        <SolarAura />

        {route === 'invitation-hawana' ? (
          <InvitationPage onNavigateHome={() => navigateTo('home')} />
        ) : (
          <>
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="fixed top-0 inset-x-0 z-50 h-[2px] origin-left bg-[#DFBE7B] pointer-events-none"
            />

            <IntroCurtain />

            <Header currentRoute={route} onNavigate={(r) => navigateTo(r)} />

            <main>
              {route === 'home' && (
                <>
                  <HeroSection onNavigate={(r) => navigateTo(r)} />
                  <HomeNarrativeSections onNavigate={navigateTo} />
                </>
              )}

              {route === 'about' && <AboutPage onNavigate={(r) => navigateTo(r)} />}

              {route === 'menu' && <MenuPage onNavigate={navigateTo} />}

              {route === 'contact' && <ContactUsPage onNavigate={(r) => navigateTo(r)} />}

              {route === 'reservations' && (
                <ReservationsPage
                  initialNote={reservationNote}
                  onNavigate={(r) => navigateTo(r)}
                />
              )}
            </main>

            <GoldenDivider surface="black" />
            <Footer onNavigate={(r) => navigateTo(r)} />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
