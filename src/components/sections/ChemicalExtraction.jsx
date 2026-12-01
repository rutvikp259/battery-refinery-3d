import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import ChemicalTank3D from '../three/ChemicalTank3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[5];

const EXTRACTION_STAGES = [
  {
    id: 'leaching',
    step: '01',
    name: 'Dissolve Black Mass in Liquid',
    topColor: '#334155',
    bottomColor: '#1E293B',
    spinning: true,
    topLabel: 'Steam & Heated Reaction',
    bottomLabel: 'Dark liquid containing Li, Ni, Co, Mn & Graphite',
    detail:
      'Black mass enters a slurry tank and flows into heated 6-kiloliter reactors. Mixing with chemicals turns the solid powder completely into liquid.',
    params: ['6 kL Boiler Reactors', 'Temperature Controlled', 'Acid & Slurry Feed'],
  },
  {
    id: 'filtration',
    step: '02',
    name: 'Filter Out Graphite First',
    topColor: '#18181B',
    bottomColor: '#334155',
    spinning: false,
    topLabel: 'Graphite stays on top (organic carbon)',
    bottomLabel: 'Clear metal liquid passes through',
    detail:
      'The dissolved liquid goes through a large filter press. Graphite — an organic material — stays on top as Product #1, while dissolved metals pass through.',
    params: ['Industrial Filter Press', 'Graphite Recovered First', 'Clean Liquid Filtrate'],
  },
  {
    id: 'manganese',
    step: '03',
    name: 'Oil & Water Split (Manganese + Trace Metals)',
    topColor: '#9333EA',
    bottomColor: '#1E3A5F',
    spinning: true,
    topLabel: 'Lighter oil chemical picks up Manganese',
    bottomLabel: 'Heavier water holds Cobalt, Nickel & Lithium',
    detail:
      'Because oil and water have different densities, shaking them together lets one chemical grab a single metal into the top layer while copper, sodium, and others are cleaned out step by step.',
    params: ['Counter-Current Mixing', 'Density Separation', 'Copper & Sodium Removed'],
  },
  {
    id: 'cobalt',
    step: '04',
    name: 'Separate Cobalt (Turns Natural Blue)',
    topColor: '#2563EB',
    bottomColor: '#1E293B',
    spinning: true,
    topLabel: 'Cobalt loads into top layer (Cobalt Blue)',
    bottomLabel: 'Remaining Nickel & Lithium flow to next tank',
    detail:
      'The remaining liquid enters the Cobalt line. The chemical grabs Cobalt (which turns a striking natural blue) and drops it off cleanly while recycling the chemical back downstairs.',
    params: ['Cobalt Blue Stream', '30% in Phone / 2.5% in EV', 'Closed Chemical Loop'],
  },
  {
    id: 'nickel-li',
    step: '05',
    name: 'Collect Nickel & Pure Lithium Liquid',
    topColor: '#16A34A',
    bottomColor: '#475569',
    spinning: false,
    topLabel: 'Nickel separated cleanly',
    bottomLabel: 'Only pure Lithium remains in final water',
    detail:
      'Repeating the same step separates Nickel, leaving only pure Lithium in the final liquid. By carefully tuning temperature, pH, molarity, and chemical dose, every metal is isolated.',
    params: ['Temperature & pH Control', 'Molarity Tuned Daily', 'Hydrometallurgy'],
  },
];

export default function ChemicalExtraction() {
  const [stageIdx, setStageIdx] = useState(3);
  const [autoPlay, setAutoPlay] = useState(false);
  const current = EXTRACTION_STAGES[stageIdx];

  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % EXTRACTION_STAGES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const selectStage = (idx) => {
    setAutoPlay(false);
    setStageIdx(idx);
  };

  return (
    <SectionWrapper id="chemical-extraction">
      <SectionTitle
        number={chapter.number}
        label="Liquid Metal Washing"
        title="Separating Metals Like Oil on Water"
        subtitle="Dissolve black powder into liquid, filter out carbon first, then lift each pure metal out one by one."
      />

      {/* Simple Stage Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-6">
        {EXTRACTION_STAGES.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={(e) => {
                wakeSection3D(e.currentTarget);
                selectStage(idx);
              }}
              aria-pressed={active}
              className={`tactile-btn p-3.5 rounded-2xl border text-left cursor-pointer ${
                active
                  ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-md'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
              }`}
            >
              <div
                className={`font-mono text-[11px] font-bold ${
                  active ? 'text-[var(--accent-on-deep)]' : 'text-[var(--text-muted)]'
                }`}
              >
                Step {st.step}
              </div>
              <div className="text-xs sm:text-sm font-bold mt-0.5 leading-snug">{st.name}</div>
            </button>
          );
        })}
      </div>

      {/* Pure 3D Tank + Minimal Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <GlassStageFrame className="lg:col-span-5 stage-glass overflow-hidden flex flex-col justify-between relative">
          <button
            type="button"
            onClick={(e) => {
              if (!autoPlay) wakeSection3D(e.currentTarget);
              setAutoPlay((p) => !p);
            }}
            aria-pressed={autoPlay}
            className={`tactile-btn absolute top-3.5 left-3.5 max-w-[calc(100%-8.5rem)] z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-md cursor-pointer ${
              autoPlay
                ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                : 'bg-[var(--bg-deep)] text-[var(--text-on-deep)]'
            }`}
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoPlay ? 'Pause' : 'Play Stages'}</span>
          </button>

          <div className="relative z-10 h-[280px] sm:h-[320px]">
            <ChemicalTank3D
              topColor={current.topColor}
              bottomColor={current.bottomColor}
              spinning={current.spinning}
            />
          </div>

          <div className="relative z-10 px-4 py-3 border-t border-[var(--border-line)] flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-[var(--text-main)]">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: current.topColor }} />
              {current.topLabel}
            </span>
            <span className="flex items-center gap-1.5 text-[var(--text-muted)]">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: current.bottomColor }} />
              {current.bottomLabel}
            </span>
          </div>
        </GlassStageFrame>

        <div className="lg:col-span-7 clean-card p-6 sm:p-7 flex flex-col justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -6 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-xs font-semibold text-[var(--text-main)]">
                Step {current.step}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">{current.name}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{current.detail}</p>

              <div className="flex flex-wrap gap-2 pt-2">
                {current.params.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-line)] text-xs font-medium text-[var(--text-main)]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
