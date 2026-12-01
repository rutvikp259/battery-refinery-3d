import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ShieldCheck, Wind, Play, Pause, RotateCcw, Eye } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import LabScene3D from '../three/LabScene3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[0];

const LAB_STATIONS = [
  {
    id: 'overview',
    step: '00',
    Icon: Eye,
    label: 'Full Lab Wing',
    title: 'Testing & Radiation Wing',
    summary: 'Every batch is scanned and assayed here before entering chemical reactors.',
    equipment: ['Metal Analyzer', 'Fume Hood', 'Radiation Gate'],
    whyItMatters: 'Lab precision enables 94–95% recovery of rare metals.',
  },
  {
    id: 'testing',
    step: '01',
    Icon: FlaskConical,
    label: 'Testing Lab',
    title: 'Metal Value Check',
    summary: 'Lab scanners measure exact Lithium, Cobalt, Nickel, and Manganese percentages.',
    equipment: ['Metal Ratio Scan', 'Purity Check', 'Sample Vials'],
    whyItMatters: 'Phones hold ~30% cobalt vs ~2.5% in EVs — guiding each batch recipe.',
  },
  {
    id: 'fume',
    step: '02',
    Icon: Wind,
    label: 'Fume Hood',
    title: 'Sealed Vapor Hood',
    summary: 'Small sample dissolving runs safely behind ventilated glass that traps fumes.',
    equipment: ['Sealed Glass Vent', 'Exhaust Fan', 'Vapor Trap'],
    whyItMatters: 'Tests chemical washing recipes safely before running full factory batches.',
  },
  {
    id: 'radiation',
    step: '03',
    Icon: ShieldCheck,
    label: 'Safety Scan',
    title: 'Incoming Safety Gate',
    summary: 'Every crate passes an automated hazard and safety scan before shredding.',
    equipment: ['Ring Scanner', 'Safety Gate', 'Intake Check'],
    whyItMatters: 'Catches leaks or foreign contaminants early to keep recovered metals clean.',
  },
];

export default function IntroLabs() {
  const [activeId, setActiveId] = useState('overview');
  const [autoTour, setAutoTour] = useState(false);

  const activeIndex = Math.max(0, LAB_STATIONS.findIndex((s) => s.id === activeId));
  const activeStation = LAB_STATIONS[activeIndex] || LAB_STATIONS[0];

  useEffect(() => {
    if (!autoTour) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = LAB_STATIONS.findIndex((s) => s.id === prev);
        return LAB_STATIONS[(idx + 1) % LAB_STATIONS.length].id;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [autoTour]);

  const selectStation = (id) => {
    setAutoTour(false);
    setActiveId(id);
  };

  return (
    <SectionWrapper id="intro" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Where It Begins"
        title="Safety Scan & Testing Lab"
        subtitle="Before opening old batteries, scientists scan them for safety and check how much metal is inside."
      />

      {/* Station Tabs + Auto Tour Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          {LAB_STATIONS.map((station) => {
            const Icon = station.Icon;
            const isSelected = station.id === activeId;
            return (
              <button
                key={station.id}
                type="button"
                aria-pressed={isSelected}
                onClick={(e) => {
                  wakeSection3D(e.currentTarget);
                  selectStation(station.id);
                }}
                className={`tactile-btn inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-sm'
                    : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{station.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={autoTour}
            onClick={(e) => {
              if (!autoTour) wakeSection3D(e.currentTarget);
              setAutoTour((prev) => !prev);
            }}
            className={`tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
              autoTour
                ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                : 'bg-[var(--bg-deep)] text-[var(--text-on-deep)]'
            }`}
          >
            {autoTour ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoTour ? 'Pause 3D Tour' : 'Play 3D Tour'}
          </button>

          {activeId !== 'overview' && (
            <button
              type="button"
              onClick={() => selectStation('overview')}
              className="tactile-btn inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              title="Reset 3D camera"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* 3D Interactive Lab + Minimal Station Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <GlassStageFrame className="lg:col-span-7 stage-glass overflow-hidden">
          <div className="relative z-10 h-[320px] sm:h-[380px]">
            <LabScene3D activeStop={activeId} />
          </div>
        </GlassStageFrame>

        <div className="lg:col-span-5 clean-card p-6 sm:p-7 flex flex-col justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStation.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="inline-flex w-fit px-2.5 py-0.5 rounded-full bg-[var(--bg-deep)] text-[var(--accent-on-deep)] font-mono text-xs font-bold">
                Station {activeStation.step}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                {activeStation.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {activeStation.summary}
              </p>
              <div className="pt-3 border-t border-[var(--border-line)] text-xs font-medium text-[var(--text-main)]">
                {activeStation.whyItMatters}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
