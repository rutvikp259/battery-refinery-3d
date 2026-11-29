import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ShieldCheck, Wind, Play, Pause, RotateCcw, Eye } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import LabScene3D from '../three/LabScene3D';
import { chapters } from '../../data/chapters';

const chapter = chapters[0];

const LAB_STATIONS = [
  {
    id: 'overview',
    step: '00',
    Icon: Eye,
    label: 'Full Lab Wing',
    title: 'Inside the R&D, Testing & Radiation Wing',
    summary:
      'Every battery recycling refinery starts in the laboratory — testing incoming packs and black mass before any chemical reactor runs.',
    equipment: ['Benchtop Metal Analyzer', 'Ventilated Fume Hood', 'Radiation Screening Gate'],
    whyItMatters:
      'Because lithium, nickel, cobalt, and manganese do not exist abundantly everywhere, lab precision allows 94–95% of them to be recovered cleanly.',
  },
  {
    id: 'testing',
    step: '01',
    Icon: FlaskConical,
    label: 'Testing Lab',
    title: 'Elemental Testing Bench (XRF & ICP-OES)',
    summary:
      'Scientists place crushed black mass vials under benchtop scanners to measure exact percentages of Lithium, Cobalt, Nickel, and Manganese.',
    equipment: ['XRF Quick Screening', 'ICP-OES Purity Check', 'Black Mass Assay Vials'],
    whyItMatters:
      'Phone batteries carry ~30% cobalt while EV batteries carry ~2.5%. The lab numbers tell the main plant the exact chemical recipe needed.',
  },
  {
    id: 'fume',
    step: '02',
    Icon: Wind,
    label: 'Fume Hood',
    title: 'Fume-Hood Sample Preparation',
    summary:
      'Solid samples are dissolved into acid solutions inside enclosed glass fume hoods that pull out and neutralize toxic gases overhead.',
    equipment: ['Acid-Proof Glass Sash', 'Overhead Exhaust Duct', 'Wet Scrubber Filter'],
    whyItMatters:
      'Protects lab chemists from acid vapors while testing new chemical recipes at small scale before scaling up to factory tanks.',
  },
  {
    id: 'radiation',
    step: '03',
    Icon: ShieldCheck,
    label: 'Radiation Lab',
    title: 'Radiation & Safety Screening Lab',
    summary:
      'Before large battery shipments are shredded or smelted, dedicated radiation detectors scan incoming scrap crates for safe handling.',
    equipment: ['Portal Radiation Scanner', 'Safety Compliance Check', 'Material Intake Gate'],
    whyItMatters:
      'Guarantees zero radioactive contamination or unsafe hazard enters the recycling line, keeping plant operators and recovered salts safe.',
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
        label="Where Everything Starts"
        title="Inside the Testing & Radiation Labs"
        subtitle="Click any station below — or press Play Lab Tour — to fly the 3D camera inside the testing bench, fume hood, and radiation scanner."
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
                onClick={() => selectStation(station.id)}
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
            onClick={() => setAutoTour((prev) => !prev)}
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

      {/* 3D Interactive Lab + Station Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 deep-card ambient-stage-glow overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-on-deep)]">
              3D Laboratory View · {activeStation.label}
            </span>
            <span className="text-[11px] font-mono text-[var(--accent)]">
              Drag to orbit · Scroll to zoom
            </span>
          </div>

          <div className="relative z-10 h-[300px] sm:h-[360px]">
            <LabScene3D activeStop={activeId} />
          </div>

          <div className="relative z-10 px-4 py-3 border-t border-[var(--border-deep)] flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-on-deep-muted)]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#3B82F6]" /> Left: XRF / ICP Bench
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E89B3C]" /> Center: Fume Hood
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#22C55E]" /> Right: Radiation Gate
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 clean-card p-6 flex flex-col justify-between overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStation.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[var(--text-muted)] mb-1">
                  Station {activeStation.step}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] mb-2.5">
                  {activeStation.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {activeStation.summary}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-[var(--text-main)] mb-2">
                  Equipment Visible in 3D
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeStation.equipment.map((eq) => (
                    <span
                      key={eq}
                      className="px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-line)] text-xs font-medium text-[var(--text-main)]"
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border-line)]">
                <div className="text-xs font-bold text-[var(--text-main)] mb-1">
                  Why This Matters
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                  {activeStation.whyItMatters}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
