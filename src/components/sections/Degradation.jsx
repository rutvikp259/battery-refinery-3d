import { useState } from 'react';
import { Zap, RotateCcw, AlertTriangle, ShieldCheck } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import Degradation3D from '../three/Degradation3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';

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
  };

  const healthPct = Math.max(60, Math.round(((30 - trappedCount) / 30) * 100));
  const atEol = healthPct <= 80;

  return (
    <SectionWrapper id="degradation">
      <SectionTitle
        number={chapter.number}
        label="Ion Physics"
        title="Why Capacity Drops & 80% Charges Fast"
        subtitle="When 20% of lithium ions stay trapped and stop returning, EV life ends — and recycling begins."
      />

      <GlassStageFrame tiltStrength={2.0} className="deep-card ambient-stage-glow overflow-hidden mb-8 shadow-lg">
        {/* Interactive Controls */}
        <div className="relative z-10 p-4 border-b border-[var(--border-deep)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(MODES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`tactile-btn px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  mode === key
                    ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                    : 'bg-[var(--bg-deep-soft)] text-[var(--text-on-deep)] hover:opacity-90'
                }`}
              >
                {cfg.label}
              </button>
            ))}

            <button
              type="button"
              onClick={simulateAging}
              className="tactile-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-red-500/20 border border-red-400/50 text-red-200 hover:bg-red-500/30 cursor-pointer"
            >
              Age +120 Cycles
            </button>

            <button
              type="button"
              onClick={resetCell}
              className="tactile-btn inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-[var(--bg-deep-soft)] text-[var(--text-on-deep-muted)] hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSolidState((s) => !s)}
            className={`tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              solidState
                ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                : 'bg-[var(--bg-deep-soft)] text-[var(--text-on-deep)]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            {solidState ? 'Solid-State Track (On)' : 'Switch to Solid-State'}
          </button>
        </div>

        {/* 3D Simulation + Live Telemetry */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-4 border-b lg:border-b-0 lg:border-r border-[var(--border-deep)]">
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
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Charge Level</div>
                <div className="text-xl font-bold font-mono text-[var(--text-on-deep)] tabular-nums mt-0.5">{soc}%</div>
              </div>
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Cycles Used</div>
                <div className="text-xl font-bold font-mono text-[var(--text-on-deep)] tabular-nums mt-0.5">{cycles}</div>
              </div>
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Stuck Ions</div>
                <div className="text-xl font-bold font-mono text-red-300 tabular-nums mt-0.5">
                  {trappedCount} / 30
                </div>
              </div>
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Battery Health</div>
                <div className="text-xl font-bold font-mono text-[var(--accent)] tabular-nums mt-0.5">
                  {healthPct}%
                </div>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                atEol
                  ? 'bg-red-500/15 border-red-400/40 text-red-100'
                  : 'bg-white/5 border-white/15 text-[var(--text-on-deep)]'
              }`}
            >
              {atEol ? (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-300" />
              ) : (
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent)]" />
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
