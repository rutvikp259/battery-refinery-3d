/*!
 * SPDX-License-Identifier: Apache-2.0
 * Battery Recycling — 3D Process Guide | Author: Rutvik Patel
 * Source: https://github.com/rutvikp259/battery-refinery-3d
 */
import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { AppProvider } from './context/AppContext';
import { registerLenis, smoothScrollTo } from './utils/scrollTo';
import Header from './components/layout/Header';
import ChapterNav from './components/layout/ChapterNav';
import FluidMarquee from './components/layout/FluidMarquee';
import CommandPalette from './components/layout/CommandPalette';
import Footer from './components/layout/Footer';
import AudioPlayer from './components/layout/AudioPlayer';
import SectionBoundary from './components/layout/SectionBoundary';
import NotFoundPage from './components/ui/NotFoundPage';

import Hero from './components/sections/Hero';
import IntroLabs from './components/sections/IntroLabs';
import BatteryTypes from './components/sections/BatteryTypes';

// Code-split below-the-fold sections for smaller initial JS payload
const BatteryAnatomy = lazy(() => import('./components/sections/BatteryAnatomy'));
const Degradation = lazy(() => import('./components/sections/Degradation'));
const RecyclingProcess = lazy(() => import('./components/sections/RecyclingProcess'));
const ChemicalExtraction = lazy(() => import('./components/sections/ChemicalExtraction'));
const MaterialRecovery = lazy(() => import('./components/sections/MaterialRecovery'));
const SecondLife = lazy(() => import('./components/sections/SecondLife'));
const EnergyProducts = lazy(() => import('./components/sections/EnergyProducts'));
const SmartAutomation = lazy(() => import('./components/sections/SmartAutomation'));
const FutureScale = lazy(() => import('./components/sections/FutureScale'));

function SectionFallback() {
  return (
    <div className="border-t border-[var(--border-line)] bg-[var(--bg-page)] px-6 py-20 max-w-7xl mx-auto text-xs font-mono text-[var(--text-muted)]">
      Loading section...
    </div>
  );
}

export default function App() {
  const [routePath, setRoutePath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onPopState = () => setRoutePath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      lerp: 0.18,
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.2,
    });
    registerLenis(lenis);

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Preload lazy below-the-fold sections quietly on idle so fast scrolling never hits network stalls
    const scheduleIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 700));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    const preloadHandle = scheduleIdle(() => {
      void import('./components/sections/BatteryAnatomy');
      void import('./components/sections/Degradation');
      void import('./components/sections/RecyclingProcess');
      void import('./components/sections/ChemicalExtraction');
      void import('./components/sections/MaterialRecovery');
      void import('./components/sections/SecondLife');
      void import('./components/sections/EnergyProducts');
      void import('./components/sections/SmartAutomation');
      void import('./components/sections/FutureScale');
    });

    return () => {
      cancelIdle(preloadHandle);
      cancelAnimationFrame(rafId);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  // Delegated cursor spotlight coordinate tracker (zero React re-renders)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onPointerMove = (e) => {
      if (e.buttons !== 0) return;
      const card = e.target?.closest?.('.clean-card, .deep-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const isNotFound = routePath !== '/' && routePath !== '/index.html';

  useEffect(() => {
    if (isNotFound && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [isNotFound]);

  const navigateHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      smoothScrollTo('top');
    }
    setRoutePath('/');
  };

  const navigateChapter = (sectionId) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
    }
    setRoutePath('/');
    setTimeout(() => {
      smoothScrollTo(sectionId);
    }, 80);
  };

  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--bg-deep)] focus:text-[var(--text-on-deep)] focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        <Header />
        {!isNotFound && <ChapterNav />}

        <main id="main-content">
          {isNotFound ? (
            <NotFoundPage onGoHome={navigateHome} onExplore={navigateChapter} />
          ) : (
            <>
              <SectionBoundary name="Hero"><Hero /></SectionBoundary>
              <FluidMarquee />
              <SectionBoundary name="IntroLabs"><IntroLabs /></SectionBoundary>
              <SectionBoundary name="BatteryTypes"><BatteryTypes /></SectionBoundary>

              <Suspense fallback={<SectionFallback />}>
                <SectionBoundary name="BatteryAnatomy"><BatteryAnatomy /></SectionBoundary>
                <SectionBoundary name="Degradation"><Degradation /></SectionBoundary>
                <SectionBoundary name="RecyclingProcess"><RecyclingProcess /></SectionBoundary>
                <SectionBoundary name="ChemicalExtraction"><ChemicalExtraction /></SectionBoundary>
                <SectionBoundary name="MaterialRecovery"><MaterialRecovery /></SectionBoundary>
                <SectionBoundary name="SecondLife"><SecondLife /></SectionBoundary>
                <SectionBoundary name="EnergyProducts"><EnergyProducts /></SectionBoundary>
                <SectionBoundary name="SmartAutomation"><SmartAutomation /></SectionBoundary>
                <SectionBoundary name="FutureScale"><FutureScale /></SectionBoundary>
              </Suspense>
            </>
          )}
        </main>

        <Footer />
        {!isNotFound && <AudioPlayer />}
        <CommandPalette />
      </div>
    </AppProvider>
    </MotionConfig>
  );
}
