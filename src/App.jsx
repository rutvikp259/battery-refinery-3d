import { lazy, Suspense } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/layout/Header';
import ChapterNav from './components/layout/ChapterNav';
import Footer from './components/layout/Footer';
import AudioPlayer from './components/layout/AudioPlayer';
import SectionBoundary from './components/layout/SectionBoundary';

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
  return (
    <AppProvider>
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--bg-deep)] focus:text-[var(--text-on-deep)] focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        <Header />
        <ChapterNav />

        <main id="main-content">
          <SectionBoundary name="Hero"><Hero /></SectionBoundary>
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
        </main>

        <Footer />
        <AudioPlayer />
      </div>
    </AppProvider>
  );
}
