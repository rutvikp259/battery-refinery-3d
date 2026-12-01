import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight, Search } from 'lucide-react';
import { chapters } from '../../data/chapters';
import { useApp, useSection } from '../../hooks/useApp';
import { smoothScrollTo } from '../../utils/scrollTo';
import ThemePicker from './ThemePicker';
import BrandLogo from '../ui/BrandLogo';

export default function Header() {
  const { activeTheme } = useApp();
  const { currentSection, setCurrentSection } = useSection();
  const isDark = activeTheme?.isDark;
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setChaptersOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setChaptersOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToSection = (id) => {
    smoothScrollTo(id);
    setCurrentSection(id);
    setMobileMenuOpen(false);
    setChaptersOpen(false);
  };

  const activeChapter = chapters.find((ch) => ch.id === currentSection) || chapters[0];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b border-[var(--border-line)] ${
          scrolled || mobileMenuOpen
            ? 'bg-[var(--bg-card)]/95 backdrop-blur-md shadow-sm'
            : 'bg-[var(--bg-page)]/90 backdrop-blur-sm'
        }`}
      >
        {/* Top reading progress rail (GPU transform only, zero re-renders on scroll) */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--bg-alt)] overflow-hidden">
          <motion.div
            className="h-full w-full origin-left bg-[var(--accent)]"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
            {/* Brand */}
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
            >
              <div className="w-8 h-8 rounded-xl bg-[var(--bg-deep)] text-[var(--accent-on-deep)] flex items-center justify-center shadow-xs">
                <BrandLogo className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[var(--text-main)] leading-none tracking-tight">
                  Battery Recycling
                </div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5 hidden sm:block">
                  3D Lab to Refinery Guide
                </div>
              </div>
            </button>

            {/* Desktop & Laptop Nav */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Simple Quick Nav */}
              <nav className="flex items-center gap-1" aria-label="Main sections">
                {[
                  { id: 'intro', label: 'Labs' },
                  { id: 'battery-types', label: 'Battery Types' },
                  { id: 'battery-architecture', label: 'Inside Cell' },
                  { id: 'degradation', label: 'Why It Dies' },
                  { id: 'recycling-process', label: 'Recycling' },
                  { id: 'chemical-extraction', label: 'Extraction' },
                  { id: 'second-life', label: 'Second Life' },
                ].map((item) => {
                  const isActive = currentSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`tactile-btn relative px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap ${
                        isActive
                          ? isDark
                            ? 'text-[var(--accent-text)] font-semibold'
                            : 'text-[var(--text-on-deep)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-alt)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="headerNavPill"
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className={`absolute inset-0 rounded-full ${
                            isDark ? 'bg-[var(--accent)]' : 'bg-[var(--bg-deep)]'
                          }`}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* 12-Part Menu Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setChaptersOpen((prev) => !prev)}
                  aria-expanded={chaptersOpen}
                  aria-haspopup="menu"
                  className="tactile-btn flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-main)] hover:border-[var(--text-muted)] cursor-pointer whitespace-nowrap"
                >
                  <span>
                    Part {String(activeChapter.number).padStart(2, '0')}/12
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${chaptersOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {chaptersOpen && (
                    <motion.div
                      initial={{ opacity: 0.9, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      data-lenis-prevent
                      className="absolute right-0 mt-2 w-72 max-h-[75vh] overflow-y-auto rounded-2xl bg-[var(--bg-card)] border border-[var(--border-line)] shadow-xl p-2 space-y-1 origin-top-right"
                    >
                    {chapters.map((ch) => {
                      const isActive = currentSection === ch.id;
                      return (
                        <button
                          key={ch.id}
                          onClick={() => scrollToSection(ch.id)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)]'
                              : 'text-[var(--text-main)] hover:bg-[var(--bg-alt)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold truncate">
                              {String(ch.number).padStart(2, '0')}. {ch.title}
                            </div>
                            <div
                              className={`text-[11px] truncate ${
                                isActive ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                              }`}
                            >
                              {ch.subtitle}
                            </div>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                        </button>
                      );
                    })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Search (Cmd/Ctrl+K) */}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
                aria-label="Search stages and terms"
                className="tactile-btn hidden lg:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-muted)] cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[var(--bg-alt)] border border-[var(--border-line)]">
                  ⌘K
                </kbd>
              </button>

              {/* 60-30-10 Custom Color Picker */}
              <ThemePicker />
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
                aria-label="Search stages and terms"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border-line)] bg-[var(--bg-card)] text-[var(--text-main)] cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <ThemePicker compact={true} />

              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-chapter-drawer"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border-line)] bg-[var(--bg-card)] text-[var(--text-main)] cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-chapter-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="All 12 chapters navigation"
          data-lenis-prevent
          className="fixed inset-0 z-40 bg-[var(--bg-page)]/98 backdrop-blur-md lg:hidden overflow-y-auto pt-20 pb-28 px-4 sm:px-6"
        >
          <div className="max-w-2xl mx-auto">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
              All 12 Chapters — Tap to Jump
            </div>
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {chapters.map((ch) => {
                const isActive = currentSection === ch.id;
                return (
                  <button
                    key={ch.id}
                    onClick={() => scrollToSection(ch.id)}
                    className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-left cursor-pointer ${
                      isActive
                        ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)]'
                        : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold opacity-70">
                        Part {String(ch.number).padStart(2, '0')}
                      </div>
                      <div className="text-sm font-bold truncate">{ch.title}</div>
                      <div className="text-xs opacity-70 truncate">{ch.subtitle}</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60" />
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
