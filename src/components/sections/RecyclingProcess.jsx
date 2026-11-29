import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import StatCounter from '../ui/StatCounter';
import ProcessStep from '../ui/ProcessStep';
import PreProcess3D from '../three/PreProcess3D';
import { chapters } from '../../data/chapters';
import { processSteps } from '../../data/processSteps';

const chapter = chapters[4];
const physicalSteps = processSteps.slice(0, 5);

const GLOSSARY_TERMS = [
  { term: 'Black Mass', def: 'Dark crushed-coal powder (40–50% of cell weight) holding Li, Ni, Co, Mn, and Graphite.' },
  { term: 'SOH', def: 'State of Health — how much original battery capacity remains (100% down to <40%).' },
  { term: 'Hydrometallurgy', def: 'Dissolving black mass in water/acid to extract pure metals at low heat.' },
  { term: 'Raffinate', def: 'The purified liquid stream left after target metals are pulled into the top oil layer.' },
];

function StepDetailCard({ step }) {
  return (
    <div className="deep-card p-6 space-y-4">
      <div className="flex items-start justify-between gap-4 pb-3 border-b border-[var(--border-deep)]">
        <div>
          <span className="text-xs font-semibold text-[var(--accent)]">
            Step {String(step.step).padStart(2, '0')}
          </span>
          <h3 className="text-xl font-bold text-[var(--text-on-deep)] mt-0.5">
            {step.title}
          </h3>
        </div>
        {step.capacity && (
          <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold shrink-0">
            {step.capacity}
          </span>
        )}
      </div>

      <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed">{step.detail}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-black/25 border border-[var(--border-deep)]">
          <div className="text-xs font-semibold text-[var(--text-on-deep-muted)] mb-2">Goes In</div>
          <ul className="space-y-1">
            {step.inputs.map((item) => (
              <li key={item} className="text-xs text-[var(--text-on-deep)] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-3.5 rounded-xl bg-black/25 border border-[var(--border-deep)]">
          <div className="text-xs font-semibold text-[var(--accent)] mb-2">Comes Out</div>
          <ul className="space-y-1">
            {step.outputs.map((item) => (
              <li key={item} className="text-xs text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function RecyclingProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedStep = physicalSteps[activeIndex] || physicalSteps[0];

  return (
    <SectionWrapper id="recycling-process" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Turning Dead Batteries Into Black Mass"
        title="Safe Discharge, Inert Shredding & Black Mass"
        subtitle="Even when a battery dies, all metals inside remain intact. Click any stage below to follow the 3D conveyor line from pack intake to Black Mass."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCounter note="Annual Capacity" value={5000} unit="tons/yr" label="Total battery processing scale" />
        <StatCounter note="Extraction Rate" value={95} unit="%" label="94–95% of materials recovered" />
        <StatCounter note="Black Mass Weight" value={45} unit="%" label="40–50% of cell mass holds core metals" />
        <StatCounter note="Purity Level" value={99} unit="%+" label="Ready for brand-new batteries" />
      </div>

      {/* Interactive 3D Shredding & Pre-Processing Line */}
      <div className="deep-card ambient-stage-glow overflow-hidden mb-8">
        <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--text-on-deep)]">
            3D Mechanical Line · Stage {String(selectedStep.step).padStart(2, '0')}: {selectedStep.title}
          </span>
          <span className="text-[11px] font-mono text-[var(--accent)]">
            Click steps below to fly camera · Drag to orbit
          </span>
        </div>

        <div className="relative z-10 h-[270px] sm:h-[320px]">
          <PreProcess3D activeIndex={activeIndex} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-10">
        <div className="lg:col-span-6 space-y-2.5">
          {physicalSteps.map((step, i) => (
            <div key={step.id} className="space-y-2.5">
              <ProcessStep
                step={step.step}
                name={step.title}
                description={step.description}
                isActive={activeIndex === i}
                onClick={() => setActiveIndex(i)}
              />
              {activeIndex === i && (
                <div className="lg:hidden">
                  <StepDetailCard step={step} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStep.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <StepDetailCard step={selectedStep} />
            </motion.div>
          </AnimatePresence>

          {/* Industry Method Comparison */}
          <div className="clean-card p-5 space-y-3">
            <h4 className="text-sm font-bold text-[var(--text-main)]">
              3 Ways Refineries Recycle Batteries
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-line)]">
                <strong className="text-[var(--text-main)]">1. High-Heat Smelting (Pyrometallurgy):</strong>{' '}
                <span className="text-[var(--text-muted)]">Melts cells in a furnace — high energy &amp; loses Lithium and Graphite.</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-line)]">
                <strong className="text-[var(--text-main)]">2. Liquid Chemical Refining (Hydrometallurgy — This Plant):</strong>{' '}
                <span className="text-[var(--text-main)]">Low-heat water/acid refining recovers 95%+ of all 5 materials cleanly.</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-line)]">
                <strong className="text-[var(--text-main)]">3. Carbothermal Reduction:</strong>{' '}
                <span className="text-[var(--text-muted)]">Uses internal carbon under controlled heat to produce commodity-grade alloys.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Key Terms Strip for Beginners */}
      <div className="clean-card p-5">
        <div className="text-xs font-semibold text-[var(--text-muted)] mb-3">
          Quick Key Terms Guide
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {GLOSSARY_TERMS.map((g) => (
            <div key={g.term} className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-line)]">
              <div className="text-xs font-bold text-[var(--text-main)]">{g.term}</div>
              <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed">{g.def}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
