import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import ChemicalTank3D from '../three/ChemicalTank3D';
import { chapters } from '../../data/chapters';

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
  const current = EXTRACTION_STAGES[stageIdx];

  return (
    <SectionWrapper id="chemical-extraction">
      <SectionTitle
        number={chapter.number}
        label="Hydrometallurgy Explained Simply"
        title="Separating Metals Like Oil Floating on Water"
        subtitle="Click each step below to watch the 3D chemical mixer-settler separate dissolved black mass into single pure metals."
      />

      {/* Simple Stage Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-6">
        {EXTRACTION_STAGES.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`tactile-btn p-3.5 rounded-2xl border text-left cursor-pointer ${
                active
                  ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-md'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
              }`}
            >
              <div
                className={`font-mono text-[11px] font-bold ${
                  active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                }`}
              >
                Step {st.step}
              </div>
              <div className="text-xs sm:text-sm font-bold mt-0.5 leading-snug">{st.name}</div>
            </button>
          );
        })}
      </div>

      {/* 3D Tank Animation + Simple Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 deep-card ambient-stage-glow overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-on-deep)]">
              3D Separation Tank — Step {current.step}
            </span>
            <span className="text-[11px] font-mono text-[var(--accent)]">Drag to rotate</span>
          </div>

          <div className="relative z-10 h-[260px] sm:h-[290px]">
            <ChemicalTank3D
              topColor={current.topColor}
              bottomColor={current.bottomColor}
              spinning={current.spinning}
            />
          </div>

          <div className="relative z-10 p-4 border-t border-[var(--border-deep)] space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm shrink-0 transition-colors duration-300" style={{ backgroundColor: current.topColor }} />
              <span className="text-[var(--text-on-deep)]">
                <strong>Top Layer:</strong> {current.topLabel}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm shrink-0 transition-colors duration-300" style={{ backgroundColor: current.bottomColor }} />
              <span className="text-[var(--text-on-deep-muted)]">
                <strong>Bottom Layer:</strong> {current.bottomLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 clean-card p-6 flex flex-col justify-between overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -6 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div>
                <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-xs font-semibold text-[var(--text-main)]">
                  Step {current.step} Details
                </span>
                <h3 className="text-2xl font-bold text-[var(--text-main)] mt-3 mb-3">{current.name}</h3>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {current.detail}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
                  Key Highlights
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.params.map((p) => (
                    <span
                      key={p}
                      className="px-3 py-1.5 rounded-full bg-[var(--bg-alt)] border border-[var(--border-line)] text-xs font-medium text-[var(--text-main)]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-4 mt-6 border-t border-[var(--border-line)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] mb-3">
              4 Settings Controlled Automatically in This Step
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: 'Temperature', desc: 'Boiler-heated tanks' },
                { name: 'pH Level', desc: 'Acidity balance' },
                { name: 'Molarity', desc: 'Solution strength' },
                { name: 'Chemical Dose', desc: 'Matched to battery type' },
              ].map((v) => (
                <div key={v.name} className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-line)]">
                  <div className="text-xs font-bold text-[var(--text-main)]">{v.name}</div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
