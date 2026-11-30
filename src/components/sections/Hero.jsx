import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Layers } from 'lucide-react';
import BatteryCell3D from '../three/BatteryCell3D';
import FluidBackdrop3D from '../three/FluidBackdrop3D';

const HIGHLIGHTS = [
  { label: 'Plant Capacity', value: '5,000 Tons / Yr', note: 'Scaling toward 1,00,000 tons' },
  { label: 'Metal Recovered', value: '94% – 95%', note: 'Battery-grade reusable quality' },
  { label: 'Materials Extracted', value: '5 Core Outputs', note: 'Lithium, Cobalt, Nickel, Mn & Graphite' },
  { label: 'Plant Engineering', value: 'In-House Built', note: 'Custom fiberglass reactors & automation' },
];

export default function Hero() {
  const [exploded, setExploded] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cardFloatY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative bg-[var(--bg-page)] pt-22 sm:pt-28 pb-12 sm:pb-16 overflow-hidden transition-colors duration-300"
    >
      <FluidBackdrop3D />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:pr-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean Simple Intro */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-card)]/85 backdrop-blur-md border border-[var(--border-line)] text-xs font-mono font-semibold text-[var(--text-main)] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>Interactive 3D · 12-Stage Plant Guide</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.6rem] font-bold text-[var(--text-main)] leading-[1.06] tracking-tight">
              Inside a{' '}
              <span className="text-[var(--accent)]">
                Battery Recycling
              </span>{' '}
              &amp; Refining Factory
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-xl">
              Step inside in 3D — from cell testing and second-life packs to pure recovered metals.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollTo('intro')}
                className="tactile-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-deep)] text-[var(--text-on-deep)] font-semibold text-sm hover:opacity-92 cursor-pointer shadow-sm"
              >
                Start Guided Tour
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('degradation')}
                className="tactile-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-card)] border border-[var(--border-line)] text-[var(--text-main)] font-semibold text-sm hover:border-[var(--text-muted)] cursor-pointer"
              >
                Try Live Ion Simulation
              </button>
            </div>
          </div>

          {/* Right: Clean Frameless 3D Battery Cell */}
          <motion.div
            style={{ y: cardFloatY, scale: cardScale }}
            className="lg:col-span-5 will-change-transform"
          >
            <div className="deep-card ambient-stage-glow overflow-hidden shadow-2xl relative">
              <button
                type="button"
                onClick={() => setExploded((prev) => !prev)}
                className="tactile-btn absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold shadow-md cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                {exploded ? 'Close Cell' : 'Open Inside'}
              </button>

              <div className="relative h-[340px] sm:h-[400px]">
                <BatteryCell3D exploded={exploded} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Simple Key Numbers */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="clean-card p-5">
              <div className="text-xs font-medium text-[var(--text-muted)]">{item.label}</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--text-main)] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-[var(--text-muted)]">{item.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
