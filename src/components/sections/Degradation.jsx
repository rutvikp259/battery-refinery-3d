import { useState } from 'react';
import { Zap, RotateCcw, AlertTriangle, ShieldCheck } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import Degradation3D from '../three/Degradation3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[3];

const MODES = {
  charge: {
    label: 'Normal Charge',
    note: 'Ions cross the lake calmly from Cathode to empty seats on the Anode.',
  },
  fast: {
    label: '5-Min Fast Charge',
    note: 'Rushing all ions across in 5 minutes causes traffic chaos and sharp red dendrites unless solid tracks exist.',
  },
  discharge: {
    label: 'Using Device',
    note: 'Ions swim back to power your phone or EV. Over months, some ions stay stuck and never return.',
  },
};

export default function Degradation() {
  const [mode, setMode] = useState('charge');
  const [solidState, setSolidState] = useState(false);
  const [cycles, setCycles] = useState(1);
  const [trappedCount, setTrappedCount] = useState(0);
  const [soc, setSoc] = useState(20);

  const simulateAging = () => {
    setTrappedCount((prev) => Math.min(12, prev + 2));
    setCycles((c) => c + 120);
  };

  const resetCell = () => {
    setTrappedCount(0);
    setCycles(1);
    setMode('charge');
    setSolidState(false);
  };

  const healthPct = Math.max(60, Math.round(((30 - trappedCount) / 30) * 100));
  const atEol = healthPct <= 80;

  return (
    <SectionWrapper id="degradation">
      <SectionTitle
        number={chapter.number}
        label="How Batteries Age"
        title="Why Batteries Wear Out (And Why 80% Charges Fast)"
        subtitle="Like people crossing a lake to find empty chairs — once 20% stop coming back, a car battery retires and recycling begins."
      />

      <GlassStageFrame tiltStrength={2.0} className="stage-glass overflow-hidden mb-8">
        {/* Interactive Controls */}
        <div className="relative z-10 p-4 border-b border-[var(--border-line)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(MODES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                aria-pressed={mode === key}
                onClick={(e) => {
                  wakeSection3D(e.currentTarget);
                  setMode(key);
                }}
                className={`tactile-btn px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer ${
                  mode === key
                    ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)] shadow-sm'
                    : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                }`}
              >
                {cfg.label}
              </button>
            ))}

            <button
              type="button"
              onClick={simulateAging}
              className="tactile-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/15 border border-rose-500/45 text-rose-500 hover:bg-rose-500/25 cursor-pointer"
            >
              Age +120 Cycles
            </button>

            <button
              type="button"
              onClick={resetCell}
              className="tactile-btn inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <button
            type="button"
            aria-pressed={solidState}
            onClick={(e) => {
              wakeSection3D(e.currentTarget);
              setSolidState((s) => !s);
            }}
            className={`tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer ${
              solidState
                ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)] shadow-sm'
                : 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            {solidState ? 'Solid-State Track (On)' : 'Switch to Solid-State'}
          </button>
        </div>

        {/* 3D Simulation + Live Telemetry */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-4 border-b lg:border-b-0 lg:border-r border-[var(--border-line)]">
            <div className="h-[290px] sm:h-[340px] rounded-xl overflow-hidden">
              <Degradation3D
                mode={mode}
                solidState={solidState}
                trappedCount={trappedCount}
                onSocChange={setSoc}
              />
            </div>
          </div>

          <div className="lg:col-span-4 p-5 flex flex-col justify-between space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--border-line)]">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Charge Level</div>
                <div className="text-xl font-bold font-mono text-[var(--text-main)] tabular-nums mt-0.5">{soc}%</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--border-line)]">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Cycles Used</div>
                <div className="text-xl font-bold font-mono text-[var(--text-main)] tabular-nums mt-0.5">{cycles}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--border-line)]">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Stuck Ions</div>
                <div className="text-xl font-bold font-mono text-rose-500 tabular-nums mt-0.5">
                  {trappedCount} / 30
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--bg-deep)] border border-[var(--border-deep)]">
                <div className="text-[11px] font-medium text-[var(--text-on-deep-muted)]">Battery Health</div>
                <div className="text-xl font-bold font-mono text-[var(--accent-on-deep)] tabular-nums mt-0.5">
                  {healthPct}%
                </div>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                atEol
                  ? 'bg-rose-500/12 border-rose-500/40 text-[var(--text-main)]'
                  : 'bg-[var(--bg-alt)]/85 border-[var(--border-line)] text-[var(--text-main)]'
              }`}
            >
              {atEol ? (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
              ) : (
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-ink)]" />
              )}
              <div>
                {atEol
                  ? '20% lost — ready for second life or recycling.'
                  : MODES[mode].note}
              </div>
            </div>
          </div>
        </div>
      </GlassStageFrame>
    </SectionWrapper>
  );
}
