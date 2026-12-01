import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, X, Compass, RotateCcw } from 'lucide-react';
import { chapters } from '../../data/chapters';
import { useSection } from '../../hooks/useApp';
import { smoothScrollTo } from '../../utils/scrollTo';

const FALLBACK_CHIPS = [
  { label: '01 · Labs', sectionId: 'intro' },
  { label: 'Black Mass', sectionId: 'recycling-process' },
  { label: 'Solvent Extraction', sectionId: 'chemical-extraction' },
  { label: 'SOH Sorting', sectionId: 'second-life' },
];

const QUICK_TOPICS = [
  { label: 'Black Mass Powder (40–50% weight)', sectionId: 'recycling-process', tag: 'Term' },
  { label: 'Dendrites & 5-Min Fast Charge Physics', sectionId: 'degradation', tag: 'Physics' },
  { label: 'Solvent Extraction Mixer-Settlers', sectionId: 'chemical-extraction', tag: 'Chemistry' },
  { label: 'Cobalt Sulfate & Lithium Carbonate Crystals', sectionId: 'material-recovery', tag: 'Outputs' },
  { label: 'SOH Health Grading (60–100%)', sectionId: 'second-life', tag: 'Reuse' },
  { label: '30 kW Highway Mobile Rescue Charger', sectionId: 'energy-products', tag: 'Product' },
  { label: '6 kL Boiler Reactors & Blue FRP Pipes', sectionId: 'automation', tag: 'SCADA' },
  { label: 'Closed-Loop 1,00,000 Tons Scale', sectionId: 'future', tag: 'Scale' },
];

export default function CommandPalette() {
  const { setCurrentSection } = useSection();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);

  const entries = useMemo(() => {
    const chItems = chapters.map((ch) => ({
      id: `ch-${ch.id}`,
      sectionId: ch.id,
      title: `${String(ch.number).padStart(2, '0')}. ${ch.title}`,
      subtitle: ch.subtitle,
      tag: `Part ${String(ch.number).padStart(2, '0')}`,
    }));
    const topicItems = QUICK_TOPICS.map((t, idx) => ({
      id: `topic-${idx}`,
      sectionId: t.sectionId,
      title: t.label,
      subtitle: 'Jump straight to this interactive stage',
      tag: t.tag,
    }));
    return [...chItems, ...topicItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    );
  }, [entries, query]);

  useEffect(() => {
    const openClean = () => {
      setQuery('');
      setSelectedIndex(0);
      setOpen(true);
    };
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery('');
            setSelectedIndex(0);
          }
          return !prev;
        });
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', openClean);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', openClean);
    };
  }, []);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
    return undefined;
  }, [open]);

  const jumpTo = (sectionId) => {
    smoothScrollTo(sectionId);
    setCurrentSection(sectionId);
    setOpen(false);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      jumpTo(filtered[selectedIndex].sectionId);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation search"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[var(--bg-card)] border border-[var(--border-line)] shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-line)] focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--accent)]">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-palette-results"
                aria-label="Search refinery chapters, chemistry, or terms"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search any stage, chemistry, or term (e.g. Black Mass, LFP, SOH)..."
                className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-alt)] cursor-pointer"
                aria-label="Close quick search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div
              id="command-palette-results"
              role="listbox"
              aria-label="Matching chapters and topics"
              data-lenis-prevent
              className="max-h-[55vh] overflow-y-auto p-2 space-y-1"
            >
              {filtered.length === 0 ? (
                <div className="my-2 mx-1 flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-[var(--border-line)] bg-[var(--bg-alt)]/55 px-6 py-8">
                  <div className="w-11 h-11 rounded-xl bg-[var(--bg-deep)] text-[var(--accent-on-deep)] border border-[var(--border-deep)] flex items-center justify-center mb-3 shadow-sm">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-[var(--text-main)]">
                    No matching stage or term
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)] max-w-xs leading-relaxed">
                    No results for &ldquo;{query.trim()}&rdquo;. Clear search or jump straight to a refinery highlight:
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setSelectedIndex(0);
                        inputRef.current?.focus();
                      }}
                      className="tactile-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-[11px] font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Clear Query
                    </button>
                    {FALLBACK_CHIPS.map((chip) => (
                      <button
                        key={chip.sectionId}
                        type="button"
                        onClick={() => jumpTo(chip.sectionId)}
                        className="px-3 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => jumpTo(item.sectionId)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)]'
                          : 'text-[var(--text-main)] hover:bg-[var(--bg-alt)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold truncate">{item.title}</div>
                        <div
                          className={`text-[11px] truncate ${
                            isActive ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {item.subtitle}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold ${
                            isActive
                              ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                              : 'bg-[var(--bg-alt)] text-[var(--text-muted)]'
                          }`}
                        >
                          {item.tag}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-[var(--border-line)] bg-[var(--bg-alt)]/60 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>↑↓ Navigate · Enter Jump · Esc Close</span>
              <span>12 Chapters + Key Terms</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
