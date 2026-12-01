# Lithium-Ion Battery Recycling & Refining Plant Guide (`battery-refinery-3d`)

An interactive 3D and voice-narrated educational web application explaining how a modern lithium-ion battery recycling and hydrometallurgical refining plant works — from incoming battery inspection and teardown to black mass extraction and battery-grade material recovery.

## Highlights

- **Interactive 3D Visualizations:** Powered by Three.js, React Three Fiber, and Drei with viewport-guarded `<Canvas>` mounting to stay smooth and within WebGL context budgets.
- **12-Chapter Voice Narration:** Pre-generated audio scripts (`public/audio/01-intro.mp3` – `12-future.mp3`) played via Howler.js with play/pause, clickable seek bar, and `1x / 1.25x / 1.5x` speed control.
- **60–30–10 Color Studio:** Built-in theme presets (`oat`, `navy`, `blush`, `teal`) plus 3 independent live custom color pickers with automatic contrast calculation.
- **Hardened & Code-Split Build:** Lazy-loaded sections (`React.lazy`), split vendor chunks in `vite.config.js`, `sourcemap: false`, strict hex validation, and security headers via `vercel.json` and `public/_headers`.

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Framer Motion, Lucide React
- **3D & Charts:** Three.js, `@react-three/fiber`, `@react-three/drei`, Recharts
- **Audio & Tooling:** Howler.js, `msedge-tts` (audio generation script), `oxlint`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Useful Scripts

```bash
npm run lint     # Run oxlint across the codebase
npm run build    # Production build into dist/
npm run preview  # Preview production build locally
```

To regenerate the 12 MP3 narration tracks into `public/audio/`:

```bash
node scripts/generate-audio.mjs
```

## Project Structure

- `src/components/three/` — Interactive 3D scenes (`BatteryCell3D`, `LabScene3D`, `BatteryTypes3D`, `BatteryAnatomy3D`, `Degradation3D`, `PreProcess3D`, `ChemicalTank3D`, `MaterialCrystal3D`, `SohSorter3D`, `EnergySystems3D`, `AutomationPlant3D`, `CircularLoop3D`) and `ViewportCanvas`
- `src/components/sections/` — 12 educational plant chapters + Hero section
- `src/components/layout/` — `Header`, `ChapterNav`, `AudioPlayer`, `ThemePicker`, `Footer`, `SectionWrapper`, `SectionBoundary`
- `src/data/` — Chapter metadata, battery types, process steps, recovery products, and audio scripts
- `public/audio/` — Pre-generated MP3 narrations (`01-intro.mp3` through `12-future.mp3`)

## Author, Attribution & License

Created and designed by **Rutvik Patel** ([GitHub Repository](https://github.com/rutvikp259/battery-refinery-3d)).

Licensed under the **[Apache License 2.0](LICENSE)** with mandatory attribution in **[NOTICE](NOTICE)**:

- You may study, fork, or adapt the codebase under Apache-2.0 terms.
- Any copy, fork, modified distribution, or deployed version **must retain** original copyright, `NOTICE` attribution for **Rutvik Patel**, and a clear link back to `https://github.com/rutvikp259/battery-refinery-3d`.
