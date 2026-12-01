// Lightweight color math to keep text legible regardless of what 60-30-10 colors the user picks

export function hexToRgb(hex) {
  const clean = (hex || '#000000').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function mixHex(hexA, hexB, weightB = 0.5) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex({
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
  });
}

export function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function getContrastRatio(hexA, hexB) {
  const l1 = getLuminance(hexA);
  const l2 = getLuminance(hexB);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export function ensureReadableAccent(accentHex, bgHex, minRatio = 4.5) {
  if (getContrastRatio(accentHex, bgHex) >= minRatio) return accentHex;
  const target = isDarkColor(bgHex) ? '#FFFFFF' : '#0B1320';
  for (let step = 1; step <= 8; step += 1) {
    const candidate = mixHex(accentHex, target, step * 0.11);
    if (getContrastRatio(candidate, bgHex) >= minRatio) return candidate;
  }
  return mixHex(accentHex, target, 0.88);
}

export function isDarkColor(hex) {
  return getLuminance(hex) < 0.34;
}

export function buildThemeVarsFrom603010(primary60, secondary30, accent10) {
  const pageIsDark = isDarkColor(primary60);
  const deepColor = pageIsDark
    ? mixHex(primary60, secondary30, 0.28)
    : isDarkColor(secondary30)
      ? secondary30
      : mixHex(secondary30, '#0F172A', 0.65);

  const cardBg = pageIsDark
    ? mixHex(primary60, '#FFFFFF', 0.08)
    : '#FFFFFF';

  const altBg = pageIsDark
    ? mixHex(primary60, '#FFFFFF', 0.04)
    : mixHex(primary60, secondary30, 0.08);

  const textMain = pageIsDark
    ? '#F8FAFC'
    : (isDarkColor(secondary30) ? mixHex(secondary30, '#000000', 0.15) : '#141B24');

  const textMuted = pageIsDark
    ? ensureReadableAccent(secondary30, primary60, 4.5)
    : mixHex(textMain, primary60, 0.36);

  const deepIsDark = isDarkColor(deepColor);
  const textOnDeep = deepIsDark ? '#F8FAFC' : '#0F172A';
  const textOnDeepMuted = deepIsDark
    ? (isDarkColor(secondary30) ? '#CBD5E1' : mixHex(secondary30, '#FFFFFF', 0.35))
    : '#334155';

  const accentText = isDarkColor(accent10) ? '#FFFFFF' : '#0F172A';
  const accentInk = ensureReadableAccent(accent10, cardBg, 4.5);
  const accentOnDeep = ensureReadableAccent(accent10, deepColor, 4.5);
  const accentSoft = pageIsDark
    ? mixHex(primary60, accent10, 0.18)
    : mixHex('#FFFFFF', accent10, 0.18);

  const borderLine = pageIsDark
    ? mixHex(primary60, '#FFFFFF', 0.18)
    : mixHex(primary60, textMain, 0.14);

  const borderDeep = deepIsDark
    ? mixHex(deepColor, '#FFFFFF', 0.18)
    : mixHex(deepColor, '#000000', 0.15);

  return {
    isDark: pageIsDark,
    vars: {
      '--bg-page': primary60,
      '--bg-alt': altBg,
      '--bg-card': cardBg,
      '--bg-deep': deepColor,
      '--bg-deep-soft': mixHex(deepColor, '#FFFFFF', 0.12),
      '--text-main': textMain,
      '--text-muted': textMuted,
      '--text-on-deep': textOnDeep,
      '--text-on-deep-muted': textOnDeepMuted,
      '--accent': accent10,
      '--accent-ink': accentInk,
      '--accent-on-deep': accentOnDeep,
      '--accent-text': accentText,
      '--accent-soft': accentSoft,
      '--accent-secondary': secondary30,
      '--border-line': borderLine,
      '--border-deep': borderDeep,
    },
  };
}
