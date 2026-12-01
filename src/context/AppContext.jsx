import { useState, useCallback, useEffect, useMemo } from 'react';
import { AppContext, SectionContext } from './contextObject';
import { THEMES } from '../utils/themes';
import { buildThemeVarsFrom603010, ensureReadableAccent } from '../utils/colorUtils';

const STORAGE_KEY = 'refinery_color_choice_v1';
const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

function isValidHexList(list) {
  return Array.isArray(list) && list.length === 3 && list.every((c) => typeof c === 'string' && HEX_COLOR_RE.test(c));
}

function loadInitialChoice() {
  if (typeof window === 'undefined') {
    return { mode: 'preset', presetId: 'eclipse', custom: THEMES.eclipse.swatches };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && isValidHexList(parsed.custom)) {
        const safePreset = parsed.presetId && THEMES[parsed.presetId] ? parsed.presetId : 'eclipse';
        return {
          mode: parsed.mode === 'custom' ? 'custom' : 'preset',
          presetId: safePreset,
          custom: parsed.custom.map((c) => c.toUpperCase()),
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return { mode: 'preset', presetId: 'eclipse', custom: THEMES.eclipse.swatches };
}

export function AppProvider({ children }) {
  const [currentSection, setCurrentSection] = useState('intro');
  const [isMuted, setIsMuted] = useState(false);

  const initial = useMemo(() => loadInitialChoice(), []);
  const [themeId, setThemeIdState] = useState(initial.mode === 'custom' ? 'custom' : initial.presetId);
  const [customColors, setCustomColorsState] = useState(initial.custom);

  const activeTheme = useMemo(() => {
    if (themeId === 'custom') {
      const computed = buildThemeVarsFrom603010(customColors[0], customColors[1], customColors[2]);
      return {
        id: 'custom',
        name: 'Custom 60-30-10',
        swatches: customColors,
        ...computed,
      };
    }
    const base = THEMES[themeId] || THEMES.eclipse;
    return {
      ...base,
      vars: {
        ...base.vars,
        '--accent-ink': ensureReadableAccent(base.vars['--accent'], base.vars['--bg-card'], 4.5),
        '--accent-on-deep': ensureReadableAccent(base.vars['--accent'], base.vars['--bg-deep'], 4.5),
      },
    };
  }, [themeId, customColors]);

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(activeTheme.vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  }, [activeTheme]);

  const setThemeId = useCallback((id) => {
    const preset = THEMES[id] || THEMES.oat;
    setThemeIdState(preset.id);
    setCustomColorsState(preset.swatches);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ mode: 'preset', presetId: preset.id, custom: preset.swatches })
      );
    } catch {
      // ignore
    }
  }, []);

  const updateCustomColor = useCallback((slotIndex, hex) => {
    setThemeIdState('custom');
    setCustomColorsState((prev) => {
      const next = [...prev];
      next[slotIndex] = hex.toUpperCase();
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ mode: 'custom', presetId: 'custom', custom: next })
        );
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const appValue = useMemo(
    () => ({
      isMuted,
      toggleMute,
      themeId,
      setThemeId,
      customColors,
      updateCustomColor,
      activeTheme,
      themes: THEMES,
    }),
    [isMuted, toggleMute, themeId, setThemeId, customColors, updateCustomColor, activeTheme]
  );

  const sectionValue = useMemo(
    () => ({
      currentSection,
      setCurrentSection,
    }),
    [currentSection]
  );

  return (
    <AppContext.Provider value={appValue}>
      <SectionContext.Provider value={sectionValue}>{children}</SectionContext.Provider>
    </AppContext.Provider>
  );
}
