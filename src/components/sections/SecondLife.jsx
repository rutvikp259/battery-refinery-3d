import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import SohSorter3D from '../three/SohSorter3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[7];

const SOH_BINS = [
  {
    id: 'high',
    binTag: 'Bin 100 / 80',
    range: '80–100% Health',
    sampleMah: '3,669 mAh tested',
    route: 'E-Rickshaws & Light EVs',
    life: '3–5+ Extra Years',
    color: '#22C55E',
    note: 'Cells removed from retired car or bus packs that still hold near-full capacity are grouped into matched boxes for light mobility.',
  },
  {
    id: 'mid',
    binTag: 'Bin 70 / 80',
    range: '60–80% Health',
    sampleMah: '2,840 mAh tested',
    route: 'Toys, Street Lights & Energy Storage',
    life: '3–5 Extra Years',
    color: '#3B82F6',
    note: 'Too weak for high-speed cars, but ideal for solar street lights, toys, home inverters, and stationary battery storage.',
  },
  {
    id: 'low',
    binTag: 'Bin 60',
    range: '40–60% Health',
    sampleMah: '1,950 mAh tested',
    route: 'Cameras, Wi-Fi & Light Backup',
    life: '1–3 Extra Years',
    color: '#F59E0B',
    note: 'Sorted into steady low-power backup boxes — powering facility security cameras and Wi-Fi systems.',
  },
  {
    id: 'eol',
    binTag: 'Recycle Chute',
    range: 'Below 40% Health',
    sampleMah: 'End of Life',
    route: 'Shredding & Chemical Recycling',
    life: '95% Metal Recovered',
    color: '#EF4444',
    note: 'Once cells drop too low for safe reuse, they enter shredding, black mass production, and hydrometallurgical extraction.',
  },
];

export default function SecondLife() {
  const [selectedId, setSelectedId] = useState('mid');
  const active = SOH_BINS.find((b) => b.id === selectedId) || SOH_BINS[1];

  const cycleNextBin = () => {
    const idx = SOH_BINS.findIndex((b) => b.id === selectedId);
    const next = SOH_BINS[(idx + 1) % SOH_BINS.length];
    setSelectedId(next.id);
  };

  return (
    <SectionWrapper id="second-life">
      <SectionTitle
        number={chapter.number}
        label="Reuse First"
        title="Giving 60–80% Healthy Cells a Second Life"
        subtitle="Old car batteries still hold strong energy. Healthy tested cells power steady lights and storage for 3–5 more years."
      />

      {/* Pure 3D SOH Testing & Sorting Station */}
      <GlassStageFrame tiltStrength={2.2} className="stage-glass overflow-hidden mb-8 relative">
        <button
          type="button"
          onClick={(e) => {
            wakeSection3D(e.currentTarget);
            cycleNextBin();
          }}
          className="tactile-btn absolute top-3.5 left-3.5 max-w-[calc(100%-8.5rem)] z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold shadow-md cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Route Next Grade</span>
        </button>

        <div className="h-[340px] sm:h-[380px] relative">
          <SohSorter3D selectedId={selectedId} />
        </div>
      </GlassStageFrame>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 clean-card p-5 sm:p-6 space-y-3">
          {SOH_BINS.map((bin, idx) => {
            const isSelected = bin.id === selectedId;
            const barPercent = 95 - idx * 22;
            return (
              <button
                key={bin.id}
                type="button"
                onClick={(e) => {
                  wakeSection3D(e.currentTarget);
                  setSelectedId(bin.id);
                }}
                aria-pressed={isSelected}
                className={`tactile-btn w-full p-4 rounded-2xl border text-left cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-md'
                    : 'bg-[var(--bg-alt)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-sm font-bold flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: bin.color }}
                    />
                    <span>{bin.range}</span>
                  </span>
                  <span
                    className={`text-xs ${
                      isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {bin.route}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/15 overflow-hidden">
                  <div
                    className="h-full w-full rounded-full origin-left transition-transform duration-300"
                    style={{ transform: `scaleX(${barPercent / 100})`, backgroundColor: bin.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="deep-card p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-deep)]">
              <div>
                <div className="text-xs text-[var(--text-on-deep-muted)]">Selected Group</div>
                <h3 className="text-xl font-bold text-[var(--text-on-deep)] mt-0.5">{active.range}</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-mono text-xs font-bold shrink-0">
                {active.sampleMah}
              </span>
            </div>

            <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed">{active.note}</p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Best Use</div>
                <div className="text-xs font-bold text-[var(--text-on-deep)] mt-1">{active.route}</div>
              </div>
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Second-Life Span</div>
                <div className="text-xs font-bold text-[var(--accent-on-deep)] mt-1">{active.life}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
