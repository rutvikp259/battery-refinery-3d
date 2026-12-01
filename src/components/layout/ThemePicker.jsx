import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, RotateCcw, Check } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

const SLOT_META = [
  {
    index: 0,
    ratio: '60%',
    label: 'Background',
    hint: 'Main canvas color',
    quickChips: ['#000000', '#F3EFE4', '#F5F7FC', '#0F172A', '#070B12', '#FBECEF', '#121013'],
  },
  {
    index: 1,
    ratio: '30%',
    label: 'Structure & Cards',
    hint: 'Headers, showcase & text',
    quickChips: ['#1C0F29', '#164228', '#0F172A', '#B0E0E6', '#10B981', '#1F2227', '#331424'],
  },
  {
    index: 2,
    ratio: '10%',
    label: 'Accent Highlight',
    hint: 'Buttons & active tags',
    quickChips: ['#E57E38', '#E84A33', '#2563EB', '#FFDA03', '#38BDF8', '#38E5A2', '#FB7185'],
  },
];

export default function ThemePicker({ compact = false }) {
  const { themeId, setThemeId, customColors, updateCustomColor, activeTheme, themes } = useApp();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const themeList = Object.values(themes || {});
  const swatches = activeTheme?.swatches || ['#F3EFE4', '#164228', '#E84A33'];

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Open 60-30-10 color picker"
        className="tactile-btn inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-main)] hover:border-[var(--text-muted)] cursor-pointer"
      >
        <Palette className="w-3.5 h-3.5 text-[var(--text-muted)]" />
        {!compact && <span className="hidden xl:inline">Colors</span>}
        <span className="flex items-center -space-x-1">
          {swatches.map((hex, i) => (
            <span
              key={i}
              className="w-3 h-3 rounded-full border border-white/80 shadow-xs"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="60-30-10 Color Studio"
            initial={{ opacity: 0.9, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="absolute right-0 mt-2 w-[min(300px,calc(100vw-4.75rem))] sm:w-[340px] max-h-[80vh] overflow-y-auto rounded-2xl bg-[var(--bg-card)] border border-[var(--border-line)] shadow-2xl p-4 space-y-4 origin-top-right z-50"
          >
            {/* Header + Reset */}
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-line)]">
              <div>
                <div className="text-xs font-bold text-[var(--text-main)]">
                  60–30–10 Color Studio
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Pick a preset or choose your own 3 colors
                </div>
              </div>
              <button
                type="button"
                onClick={() => setThemeId('eclipse')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-alt)] text-[11px] font-medium text-[var(--text-main)] hover:opacity-80 cursor-pointer"
                title="Reset to default theme"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Live 60-30-10 Proportion Bar */}
            <div className="h-3 w-full rounded-full overflow-hidden flex border border-[var(--border-line)]">
              <div style={{ width: '60%', backgroundColor: swatches[0] }} title={`60%: ${swatches[0]}`} />
              <div style={{ width: '30%', backgroundColor: swatches[1] }} title={`30%: ${swatches[1]}`} />
              <div style={{ width: '10%', backgroundColor: swatches[2] }} title={`10%: ${swatches[2]}`} />
            </div>

            {/* Curated Presets */}
            <div>
              <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-2">
                Curated Presets
              </div>
              <div className="grid grid-cols-2 gap-2">
                {themeList.map((t) => {
                  const selected = themeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)]'
                          : 'bg-[var(--bg-alt)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1">
                          {t.swatches.map((hex, i) => (
                            <span
                              key={i}
                              className="w-3.5 h-3.5 rounded-full border border-white/60"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        {selected && <Check className="w-3.5 h-3.5 text-[var(--accent-on-deep)]" />}
                      </div>
                      <div className="text-[11px] font-semibold truncate">{t.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom 60 / 30 / 10 Individual Color Pickers */}
            <div className="space-y-3 pt-2 border-t border-[var(--border-line)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                  Custom Color Pickers
                </span>
                {themeId === 'custom' && (
                  <span className="px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-[10px] font-bold">
                    Custom Active
                  </span>
                )}
              </div>

              {SLOT_META.map((slot) => {
                const currentHex = customColors[slot.index] || swatches[slot.index];
                return (
                  <div
                    key={slot.label}
                    className="p-2.5 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-line)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[var(--text-main)]">
                          {slot.ratio} · {slot.label}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">{slot.hint}</div>
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <span className="font-mono text-[11px] text-[var(--text-main)]">
                          {currentHex}
                        </span>
                        <input
                          type="color"
                          value={currentHex}
                          onChange={(e) => updateCustomColor(slot.index, e.target.value)}
                          aria-label={`Choose ${slot.ratio} ${slot.label} color`}
                          className="w-7 h-7 rounded-lg border border-[var(--border-line)] bg-transparent cursor-pointer p-0"
                        />
                      </label>
                    </div>

                    {/* Quick mix-and-match chips */}
                    <div className="flex items-center gap-1.5">
                      {slot.quickChips.map((chipHex) => (
                        <button
                          key={chipHex}
                          type="button"
                          onClick={() => updateCustomColor(slot.index, chipHex)}
                          aria-label={`Pick ${chipHex} for ${slot.label}`}
                          className={`w-5 h-5 rounded-full border cursor-pointer transition-transform hover:scale-110 ${
                            currentHex.toUpperCase() === chipHex.toUpperCase()
                              ? 'ring-2 ring-[var(--text-main)] border-white scale-110'
                              : 'border-black/20'
                          }`}
                          style={{ backgroundColor: chipHex }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
