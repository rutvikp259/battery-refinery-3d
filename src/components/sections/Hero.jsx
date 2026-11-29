import { useState } from 'react';
import { ArrowDown, Layers, RotateCw } from 'lucide-react';
import BatteryCell3D from '../three/BatteryCell3D';

const HIGHLIGHTS = [
  { label: 'Plant Capacity', value: '5,000 Tons / Yr', note: 'Scaling toward 1,00,000 tons' },
  { label: 'Metal Recovered', value: '94% – 95%', note: 'Battery-grade reusable quality' },
  { label: 'Materials Extracted', value: '5 Core Outputs', note: 'Lithium, Cobalt, Nickel, Mn & Graphite' },
  { label: 'Plant Engineering', value: 'In-House Built', note: 'Custom fiberglass reactors & automation' },
];

export default function Hero() {
  const [exploded, setExploded] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative bg-[var(--bg-page)] ambient-hero-bg pt-22 sm:pt-28 pb-12 sm:pb-16 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:pr-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean Simple Intro */}
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-[var(--text-main)] leading-[1.08]">
              Inside a{' '}
              <span className="underline decoration-[var(--accent)] decoration-4 underline-offset-4">
                Battery Recycling
              </span>{' '}
              &amp; Refining Factory
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
              Explore step by step in 3D how end-of-life phone, laptop, and EV batteries are tested
              for a second life — and refined back into pure metals for brand-new batteries.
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

          {/* Right: Attractive Interactive 3D Battery Cell */}
          <div className="lg:col-span-5">
            <div className="deep-card ambient-stage-glow overflow-hidden shadow-xl">
              <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[var(--border-deep)]">
                <span className="text-xs font-semibold text-[var(--text-on-deep)]">
                  Interactive 3D Battery Cell
                </span>
                <button
                  onClick={() => setExploded((prev) => !prev)}
                  className="tactile-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  {exploded ? 'Close Cell' : 'Open Inside'}
                </button>
              </div>

              <div className="relative h-[300px] sm:h-[350px]">
                <BatteryCell3D exploded={exploded} />

                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <div className="flex flex-wrap items-center gap-3 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-sm text-[11px] text-white">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" /> Aluminium + Cathode
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white" /> Plastic Separator
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" /> Copper + Graphite
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/45 text-[11px] text-white/80">
                    <RotateCw className="w-3 h-3" /> Drag to rotate
                  </span>
                </div>
              </div>
            </div>
          </div>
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
