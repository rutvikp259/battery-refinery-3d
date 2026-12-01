import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import StatCounter from '../ui/StatCounter';
import ProcessStep from '../ui/ProcessStep';
import PreProcess3D from '../three/PreProcess3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { processSteps } from '../../data/processSteps';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[4];
const physicalSteps = processSteps.slice(0, 5);

function StepDetailCard({ step }) {
  return (
    <div className="deep-card p-6 space-y-4">
      <div className="flex items-start justify-between gap-4 pb-3 border-b border-[var(--border-deep)]">
        <div>
          <span className="text-xs font-semibold text-[var(--accent-on-deep)]">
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
          <div className="text-xs font-semibold text-[var(--accent-on-deep)] mb-2">Comes Out</div>
          <ul className="space-y-1">
            {step.outputs.map((item) => (
              <li key={item} className="text-xs text-[var(--text-on-deep)] flex items-center gap-2">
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
  const [autoPlay, setAutoPlay] = useState(false);
  const selectedStep = physicalSteps[activeIndex] || physicalSteps[0];

  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % physicalSteps.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const selectStep = (i) => {
    setAutoPlay(false);
    setActiveIndex(i);
  };

  return (
    <SectionWrapper id="recycling-process" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Shredding Line"
        title="Draining, Shredding & Making Black Mass"
        subtitle="Leftover electricity is drained safely, cells are shredded, and sifted into rich dark metal powder (Black Mass)."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCounter note="Annual Capacity" value={5000} unit="tons/yr" label="Total battery processing scale" />
        <StatCounter note="Extraction Rate" value={95} unit="%" label="94–95% of materials recovered" />
        <StatCounter note="Black Mass Weight" value={45} unit="%" label="40–50% of cell mass holds core metals" />
        <StatCounter note="Purity Level" value={99} unit="%+" label="Ready for brand-new batteries" />
      </div>

      {/* Pure 3D Shredding & Pre-Processing Line */}
      <GlassStageFrame tiltStrength={2.2} className="stage-glass overflow-hidden mb-8 relative">
        <button
          type="button"
          onClick={(e) => {
            if (!autoPlay) wakeSection3D(e.currentTarget);
            setAutoPlay((p) => !p);
          }}
          aria-pressed={autoPlay}
          className={`tactile-btn absolute top-3.5 left-3.5 max-w-[calc(100%-8.5rem)] z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md cursor-pointer ${
            autoPlay
              ? 'bg-[var(--accent)] text-[var(--accent-text)]'
              : 'bg-[var(--bg-deep)] text-[var(--text-on-deep)]'
          }`}
        >
          {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{autoPlay ? 'Pause Line Tour' : 'Play Line Tour'}</span>
        </button>

        <div className="relative z-10 h-[300px] sm:h-[350px]">
          <PreProcess3D activeIndex={activeIndex} />
        </div>
      </GlassStageFrame>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-2.5">
          {physicalSteps.map((step, i) => (
            <div key={step.id} className="space-y-2.5">
              <ProcessStep
                step={step.step}
                name={step.title}
                description={step.description}
                isActive={activeIndex === i}
                onClick={() => selectStep(i)}
              />
              {activeIndex === i && (
                <div className="lg:hidden">
                  <StepDetailCard step={step} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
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
        </div>
      </div>
    </SectionWrapper>
  );
}
