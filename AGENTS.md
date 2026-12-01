# Project Guide — Battery Refinery 3D (`battery-refinery-3d`)

Persistent architectural and design reference for AI agents working in this repository.

## 1. Core Purpose & Content Rules
- Educational 12-chapter interactive 3D walkthrough of a lithium-ion battery recycling and hydrometallurgical refining plant (from lab assays, cell formats, layer anatomy, and ion degradation to shredding, solvent extraction, pure metal salts, second-life SOH sorting, clean energy systems, SCADA automation, and closed-loop 1,00,000-ton scaling).
- **Strict Brand-Free Rule:** Zero third-party company, plant, or location names anywhere in UI copy, data files (`src/data/*`), scripts, or audio tracks. Keep `docs/` ignored via `.gitignore`.
- **Simple, Friendly Copy:** Explain complex chemistry and physics clearly (plain words first, compact quick-term guides, no cluttered hero pill spam).

## 2. Tech Stack & Folder Structure
- **Framework:** React 19 + Vite 8 (`build.sourcemap: false`, vendor splitting in `vite.config.js`, lazy sections via `React.lazy` in `src/App.jsx`).
- **Styling:** Tailwind CSS v4 (`src/index.css` — keep resets strictly inside `@layer base`).
- **3D & Shaders:** `three`, `@react-three/fiber`, `@react-three/drei` inside `src/components/three/`.
  - **WebGL Context Budget Rule:** Every `<Canvas>` MUST be wrapped in `src/components/three/ViewportCanvas.jsx` (`IntersectionObserver`) so off-screen 3D scenes unmount and never exhaust browser WebGL contexts.
- **Charts, Motion & Audio:** `recharts`, `framer-motion`, `lenis` smooth scroll, `howler` (`public/audio/01-intro.mp3` – `12-future.mp3` generated via `scripts/generate-audio.mjs`), `lucide-react`.

## 3. UI & 3D Fluid Design System (21st.dev + Scrolltide Inspired)
- **60–30–10 Color Studio (`src/utils/themes.js`, `src/utils/colorUtils.js`, `ThemePicker.jsx`):**
  - Supports curated presets (`eclipse`, `oat`, `cobalt`, `teal`, `blush`, `navy`, `obsidian`) + 3 independent custom color pickers validated with `/^#[0-9A-Fa-f]{6}$/`.
  - **CSS Variable Rule:** Always style surfaces/text/accents with `--bg-page`, `--bg-alt`, `--bg-card`, `--bg-deep`, `--text-main`, `--text-muted`, `--text-on-deep`, `--text-on-deep-muted`, `--accent`, `--accent-text`, `--accent-soft`, `--border-line`, `--border-deep` so every theme renders cleanly. Never hardcode light/dark page colors on components.
- **Liquid Hero & Interactive Polish:**
  - `FluidBackdrop3D.jsx`: GLSL heightfield silk wave shader synced live to active `60–30–10` theme swatches.
  - `BatteryCell3D.jsx`: `MeshPhysicalMaterial` specular layers + orbiting `Li+` ions.
  - **Cursor Spotlight Cards:** Global delegated `pointermove` in `App.jsx` updates `--mx` / `--my` on `.clean-card` and `.deep-card` for radial spotlight and glowing border hover.
  - **Scroll Motion (`SectionWrapper.jsx`):** Uses Framer Motion `useScroll` + `useSpring` + `useTransform` on `y` and `scale`. Never gate section visibility on `opacity: 0` (`whileInView`) so scrolling never produces blank sections.
  - **Navigation & Search:** `Header.jsx`, `ChapterNav.jsx`, `FluidMarquee.jsx`, and `CommandPalette.jsx` (`Cmd/Ctrl+K`). Respect `prefers-reduced-motion` and add `data-lenis-prevent` on scrollable overlays.

## 4. Security, Quality & Verification Checklist
- **Security:** Keep CSP and security headers synced in `vercel.json` and `public/_headers`. Never load untrusted third-party CDN scripts (`SliderRevolution`, etc.).
- **React / Oxlint Rules:** Never read/write `.current` refs during render (`useEffect` / `useFrame` only), never call `setState` synchronously inside `useEffect` (`react(set-state-in-effect)`), and always rotate Three.js primitives on `<mesh>`, not `<geometry>`.
- **Verify After Edits:** Run `npm run lint` (`oxlint` -> 0 warnings, 0 errors), `npm run build`, and SSR/headless checks when changing layout or 3D code.

## 5. Automatic GRAVITAS Engineering Protocol
- **Always Active on Coding Tasks:** Automatically load and follow `.agents/skills/gravitas/SKILL.md` for all implementation, debugging, refactoring, review, and migration work in this repository.
- **Domain Extensions:** Also load `.agents/skills/gravitas-perf/SKILL.md` for performance/WebGL/scroll work, and `.agents/skills/gravitas-security/SKILL.md` for CSP, headers, sanitization, or dependency security changes.
- **Stack Specialist Skills (Auto-Curated):** Load `.agents/skills/3d-web-experience/SKILL.md` for Three.js/R3F scenes, `.agents/skills/frontend-ui-engineering/SKILL.md` for React UI composition, `.agents/skills/fixing-motion-performance/SKILL.md` for scroll/blur/compositor tuning, `.agents/skills/tailwind-patterns/SKILL.md` for Tailwind v4 tokens, and `.agents/skills/accessibility-engineering/SKILL.md` for WCAG AA / focus / reduced-motion audits.
- **6 Invariants Enforced:** Ground before editing (read target + callers), stay strictly in task scope, verify with fresh deterministic evidence after the final edit (`npm run check` / `oxlint` + `vite build` + `node scripts/smoke-check.mjs`), never retry an identical failing action unchanged, report uncertainty honestly, and end verified engineering outputs with `VERDICT: PASS` (or `VERDICT: FAIL -- <reason>`).
