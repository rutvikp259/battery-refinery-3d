import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Layers, Zap } from 'lucide-react';
import BatteryCell3D from '../three/BatteryCell3D';
import FluidBackdrop3D from '../three/FluidBackdrop3D';
import { smoothScrollTo } from '../../utils/scrollTo';

const HIGHLIGHTS = [
  { label: 'Metals Rescued', value: '94% – 95%', note: 'Reused instead of fresh mining' },
  { label: 'Yearly Scale', value: '5,000 Tons / Yr', note: 'Scaling toward 1,00,000 tons' },
  { label: 'Core Materials Saved', value: '5 Key Outputs', note: 'Lithium, Cobalt, Nickel, Mn & Graphite' },
  { label: 'How It Works', value: '12 Simple Parts', note: 'Interactive 3D models + voice guide' },
];

const HERO_WORDS = [
  { text: 'How', accent: false },
  { text: 'Dead', accent: false },
  { text: 'Batteries', accent: true },
  { text: 'Become', accent: false },
  { text: 'New', accent: true },
  { text: 'Again', accent: true },
];

export default function Hero() {
  const [hovered, setHovered] = useState(false);
  const [pinnedMode, setPinnedMode] = useState('auto');
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const activeMode = pinnedMode !== 'auto' ? pinnedMode : hovered ? 'inside' : 'closed';

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cardFloatY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const scrollTo = (id) => {
    smoothScrollTo(id);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative bg-[var(--bg-page)] pt-20 sm:pt-28 pb-16 sm:pb-24 overflow-hidden transition-colors duration-300"
    >
      <FluidBackdrop3D />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:pr-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-center">
          {/* Left: Clean Simple Intro with masked word reveal */}
          <div className="lg:col-span-7 space-y-5">
            <h1
              aria-label="How Dead Batteries Become New Again"
              className="text-3xl sm:text-5xl lg:text-[3.65rem] font-bold text-[var(--text-main)] leading-[1.06] tracking-tight flex flex-wrap gap-x-[0.26em]"
            >
              {HERO_WORDS.map((word, idx) => (
                <span key={`${word.text}-${idx}`} className="overflow-hidden inline-block pb-1 -mb-1">
                  <motion.span
                    initial={shouldReduceMotion ? false : { y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.65, delay: 0.05 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }
                    }
                    className={`inline-block ${word.accent ? 'text-[var(--accent-ink)]' : ''}`}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-xl">
              An interactive 3D walkthrough of how old phone, scooter, and EV batteries are tested,
              reused, or turned back into pure metals for brand-new batteries.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('intro')}
                className="tactile-btn glint-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-bold text-sm shadow-lg cursor-pointer hover:opacity-95"
              >
                Start Guided Tour
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('degradation')}
                className="tactile-btn glint-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-card)]/90 border border-[var(--border-line)] text-[var(--text-main)] font-semibold text-sm hover:border-[var(--accent)] cursor-pointer"
              >
                Try Live Ion Simulation
              </button>
            </div>
          </div>

          {/* Right: Open Frameless 3D Battery Floating Directly in Hero Space */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: cardFloatY, scale: cardScale }}
            className="lg:col-span-5"
          >
            <div className="relative flex flex-col items-center">
              {/* Soft borderless atmospheric glow behind the open 3D cell */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-45"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--accent) 28%, transparent), transparent 68%)',
                }}
              />

              <div
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && pinnedMode === 'auto') {
                    setHovered(true);
                  }
                }}
                onPointerLeave={() => {
                  setHovered(false);
                  if (pinnedMode === 'closed') {
                    setPinnedMode('auto');
                  }
                }}
                className="relative w-full h-[270px] sm:h-[450px]"
              >
                <BatteryCell3D mode={activeMode} />
              </div>

              {/* Floating translucent glass dock hovering cleanly below the 3D model */}
              <div className="glass-pill relative z-20 -mt-3 inline-flex items-center p-1 rounded-full">
                {[
                  { id: 'closed', label: 'Outer Cell', Icon: null },
                  { id: 'inside', label: 'Cutaway', Icon: Layers },
                  { id: 'flow', label: 'Ion Flow', Icon: Zap },
                ].map((opt) => {
                  const active = activeMode === opt.id;
                  const Icon = opt.Icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setHovered(false);
                        setPinnedMode(opt.id);
                      }}
                      className="relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors"
                      style={{ color: active ? 'var(--accent-text)' : 'var(--text-main)' }}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroCellMode"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-sm"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {Icon && <Icon className="w-3.5 h-3.5" />}
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Key Numbers with liquid glass accent hairline */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="clean-card p-5 overflow-hidden">
              <div
                aria-hidden="true"
                className="h-[2px] w-10 rounded-full mb-3 opacity-80"
                style={{ backgroundColor: 'var(--accent)' }}
              />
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
