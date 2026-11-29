import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import CircularLoop3D from '../three/CircularLoop3D';
import { chapters } from '../../data/chapters';

const futureChapter = chapters[11];
const journeyChapter = chapters[9];

const SCALE_MODES = [
  {
    id: 'pilot',
    label: '50 kg/day Pilot',
    title: 'In-House Pilot Scale',
    annualInput: '~18 tons/yr',
    estOutput: '~7.7 tons/yr',
    lines: '1x Molded FRP Bay',
    note: 'Proved continuous chemical recovery without hiring external plant consultants.',
    color: '#3B82F6',
  },
  {
    id: 'commercial',
    label: '5,000 tons/yr Plant',
    title: 'Current Commercial Refinery',
    annualInput: '5,000 tons/yr',
    estOutput: '~2,135 tons/yr',
    lines: 'Dual FRP + 6 kL Reactors',
    note: 'Automated chemistry-agnostic line processing NMC, LFP, and LCO batteries daily.',
    color: '#0EA5E9',
  },
  {
    id: 'mega',
    label: '1,00,000 tons/yr Goal',
    title: 'Replicated Mega-Scale Network',
    annualInput: '1,00,000 metric tons/yr',
    estOutput: '~42,750 tons/yr',
    lines: 'Modular Replicated Bays',
    note: 'Expanding rapidly by fabricating core fiberglass molds, tanks, and blue pipes locally.',
    color: '#22C55E',
  },
];

const SCALE_HIGHLIGHTS = [
  { label: 'Current Capacity', value: '5,000 tons/year' },
  { label: 'Target Capacity', value: '1,00,000 tons/year' },
  { label: 'External Equipment Reliance', value: 'Minimal (In-House)' },
  { label: 'Scale-Up Time', value: '4 years' },
  { label: 'Mining Stress Reduction', value: 'Significant' },
];

export default function FutureScale() {
  const [scaleMode, setScaleMode] = useState('commercial');
  const timeline = journeyChapter?.timeline || [];
  const activeScale = SCALE_MODES.find((s) => s.id === scaleMode) || SCALE_MODES[1];

  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionWrapper id="future">
      <SectionTitle
        number={futureChapter.number}
        label="Looking Ahead"
        title="Scaling to 1,00,000 Tons — Built With Local Machinery"
        subtitle="Because the refinery builds its own fiberglass molds and chemical tanks in-house, larger plants can be replicated rapidly without depending on imported equipment."
      />

      {/* Interactive 3D Closed-Loop Circular Refinery */}
      <div className="deep-card ambient-stage-glow overflow-hidden mb-8">
        <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: activeScale.color }}
            />
            <span className="text-xs sm:text-sm font-semibold text-[var(--text-on-deep)]">
              3D Closed-Loop Scale · {activeScale.title}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {SCALE_MODES.map((mode) => {
              const isSelected = mode.id === scaleMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setScaleMode(mode.id)}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-text)] shadow-sm'
                      : 'bg-black/30 text-[var(--text-on-deep-muted)] border border-[var(--border-deep)] hover:text-white'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-[340px] sm:h-[380px] relative">
          <CircularLoop3D scaleMode={scaleMode} />

          {/* Closed-Loop Station Guide & Throughput Estimate */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 px-3.5 py-2.5 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10 text-[11px] font-mono text-white space-y-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                Input: <strong style={{ color: activeScale.color }}>{activeScale.annualInput}</strong>
              </span>
              <span>
                Est. Pure Metals*:{' '}
                <strong className="text-[var(--accent)]">{activeScale.estOutput}</strong>
              </span>
              <span>
                Setup: <strong>{activeScale.lines}</strong>
              </span>
            </div>
            <div className="text-[10px] text-white/70">
              Loop: Spent Packs → Shredder &amp; Black Mass → Hydro-Refining → New Cathode Salts ·
              *Approx. ~45% black mass × 95% yield
            </div>
          </div>
        </div>
      </div>

      <div className="clean-card p-6 sm:p-8 mb-8">
        <div className="text-xs font-semibold text-[var(--text-muted)] pb-4 mb-6 border-b border-[var(--border-line)]">
          4-Year Journey (2020 – 2025+)
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {timeline.map((item, idx) => (
            <div
              key={item.year}
              className="p-4 rounded-2xl bg-[var(--bg-alt)] border border-[var(--border-line)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-deep)] text-[var(--accent)] font-mono text-xs font-bold">
                  {item.year}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Step 0{idx + 1}
                </span>
              </div>
              <h4 className="text-base font-bold text-[var(--text-main)] mb-1">{item.event}</h4>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {SCALE_HIGHLIGHTS.map((stat) => (
          <div key={stat.label} className="clean-card p-5">
            <div className="text-xs text-[var(--text-muted)]">{stat.label}</div>
            <div className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="deep-card p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-[var(--accent)] mb-2">
            Complete Refinery Lifecycle
          </div>
          <p className="text-lg sm:text-xl font-bold text-[var(--text-on-deep)] leading-snug">
            Four years from lab bench to full commercial hydrometallurgy — turning discarded
            batteries back into Lithium, Cobalt, Nickel, Manganese, and Graphite in a closed loop.
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold uppercase tracking-wider cursor-pointer hover:opacity-90 transition-opacity shrink-0"
        >
          Back to Top
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </SectionWrapper>
  );
}
