/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { CateringPage } from './components/CateringPage';
import { ContactPage } from './components/ContactPage';
import { FloatingQuickActions } from './components/FloatingQuickActions';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { ReservationsPage } from './components/ReservationsPage';

function resolveRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/about') return 'about';
  if (path === '/menu') return 'menu';
  if (path === '/catering') return 'catering';
  if (path === '/reservations') return 'reservations';
  if (path === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(resolveRouteFromLocation);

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

  const navigateTo = (target: PageRoute) => {
    const targetPath = target === 'home' ? '/' : `/${target}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div dir="ltr" className="min-h-screen bg-[#050605] text-white">
        <Header currentRoute={route} onNavigate={navigateTo} />
        <FloatingQuickActions onNavigate={navigateTo} />

        <main>
          {route === 'home' && <HomePage onNavigate={navigateTo} />}
          {route === 'about' && <AboutPage onNavigate={navigateTo} />}
          {route === 'menu' && <MenuPage onNavigate={navigateTo} />}
          {route === 'catering' && <CateringPage />}
          {route === 'reservations' && <ReservationsPage onNavigate={navigateTo} />}
          {route === 'contact' && <ContactPage onNavigate={navigateTo} />}
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}
