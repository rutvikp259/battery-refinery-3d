import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import BatteryTypes3D from '../three/BatteryTypes3D';
import { chapters } from '../../data/chapters';
import { batteryTypes } from '../../data/batteryTypes';
import { useApp } from '../../hooks/useApp';

const chapter = chapters[1];
const byApplication = batteryTypes?.byApplication || [];
const byChemistry = batteryTypes?.byChemistry || [];

const COBALT_CHART_DATA = [
  { name: 'Mobile (LCO)', cobalt: 30, fill: '#0B3048' },
  { name: 'Laptop', cobalt: 20, fill: '#3B82F6' },
  { name: '2-Wheeler', cobalt: 10, fill: '#64748B' },
  { name: '4W EV (NMC)', cobalt: 2.5, fill: '#22C55E' },
];

const STRUCTURAL_NOTES = {
  mobile: 'Flat foil-laminate pouch with thin positive & negative tabs. Packs flush with almost zero wasted space.',
  laptop: 'Rigid 18650 steel cylinder cans linked by spot-welded nickel strips, leaving small cooling air gaps between tubes.',
  'two-wheeler': 'High-density module frame built for commuter scooters and high-speed electric two-wheelers.',
  'four-wheeler': 'Thick-walled prismatic boxes (or cylindrical packs in some EVs) joined by heavy bolted copper busbars.',
  bus: 'Multiple large-format P-cells / heavy modules combined in steel frames for 200–400 kWh transit packs.',
};

export default function BatteryTypes() {
  const { activeTheme } = useApp();
  const isDark = activeTheme?.isDark;
  const chartTickColor = isDark ? '#B0E0E6' : '#476351';
  const chartAxisColor = isDark ? '#2D426B' : '#D8D1BE';
  const [selectedId, setSelectedId] = useState('mobile');
  const [autoCycle, setAutoCycle] = useState(false);

  const activeCell = byApplication.find((item) => item.id === selectedId) || byApplication[0];

  useEffect(() => {
    if (!autoCycle || byApplication.length === 0) return;
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = byApplication.findIndex((item) => item.id === prev);
        return byApplication[(idx + 1) % byApplication.length].id;
      });
    }, 3800);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const handleSelect = (id) => {
    setAutoCycle(false);
    setSelectedId(id);
  };

  return (
    <SectionWrapper id="battery-types">
      <SectionTitle
        number={chapter.number}
        label="100+ Varieties"
        title="Not All Lithium Batteries Are the Same"
        subtitle="From earphones and phones to laptops, high-speed two-wheelers, electric cars (prismatic or cylindrical), and electric buses — explore each 3D cell shape and chemistry."
      />

      {/* Interactive 3D Cell Gallery + Tour Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          {byApplication.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`tactile-btn px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-sm'
                    : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAutoCycle((p) => !p)}
          className={`tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
            autoCycle
              ? 'bg-[var(--accent)] text-[var(--accent-text)]'
              : 'bg-[var(--bg-deep)] text-[var(--text-on-deep)]'
          }`}
        >
          {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {autoCycle ? 'Pause Formats' : 'Cycle All 5 in 3D'}
        </button>
      </div>

      {/* 3D Form Factor Viewer + Cobalt % Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
        <div className="lg:col-span-7 deep-card ambient-stage-glow overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-on-deep)]">
              3D Form Factor · {activeCell?.name} ({activeCell?.cellType})
            </span>
            <span className="text-[11px] font-mono text-[var(--accent)]">Drag to rotate</span>
          </div>

          <div className="relative z-10 h-[270px] sm:h-[320px]">
            <BatteryTypes3D activeId={selectedId} />
          </div>

          <div className="relative z-10 p-4 border-t border-[var(--border-deep)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCell?.id}
                initial={{ opacity: 0.9, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.9, y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[var(--text-on-deep)]">
                    {activeCell?.cellType} · {activeCell?.chemistry}
                  </div>
                  <p className="text-xs text-[var(--text-on-deep-muted)] leading-relaxed">
                    {STRUCTURAL_NOTES[activeCell?.id]}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-mono text-xs font-bold shrink-0 self-start sm:self-center">
                  {activeCell?.capacity}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Cobalt % Chart + Why Recycling Needs Sorting */}
        <div className="lg:col-span-5 clean-card p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold text-[var(--text-muted)]">
              Why Testing Matters
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-0.5 mb-2">
              Cobalt %: Phone vs. Electric Car
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
              Every battery shares the same basic elements, just in different proportions. A phone
              battery contains around <strong>30% cobalt</strong>, while an EV battery contains
              around <strong>2.5% cobalt</strong>.
            </p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COBALT_CHART_DATA} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: chartTickColor, fontSize: 10 }}
                  axisLine={{ stroke: chartAxisColor }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: chartTickColor, fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  unit="%"
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(11,48,72,0.05)' }}
                  contentStyle={{
                    backgroundColor: isDark ? '#1A2744' : '#FFFFFF',
                    border: `1px solid ${chartAxisColor}`,
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: isDark ? '#F1F5F9' : '#143320',
                  }}
                />
                <Bar dataKey="cobalt" radius={[6, 6, 0, 0]}>
                  {COBALT_CHART_DATA.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={idx === 0 && isDark ? '#FFDA03' : entry.fill}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--border-line)] text-xs text-[var(--text-muted)]">
            Pouch cells stack flat with zero gaps; cylindrical cells leave natural cooling channels; prismatic cells use heavy bolted busbars.
          </div>
        </div>
      </div>

      {/* 4 Broad Chemistry Categories */}
      <div className="clean-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--border-line)]">
          <h3 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
            4 Main Categories of Lithium Batteries
          </h3>
          <span className="text-xs text-[var(--text-muted)]">
            Same core structure, tuned for phones, cars, or heavy buses
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {byChemistry.map((chem) => (
            <div key={chem.id} className="p-4 rounded-2xl bg-[var(--bg-alt)] border border-[var(--border-line)] space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-2xl font-bold text-[var(--text-main)]">
                  {chem.abbreviation}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">{chem.formula}</span>
              </div>
              <div className="text-sm font-semibold text-[var(--text-main)]">{chem.fullName}</div>
              <div className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-line)] space-y-1">
                <div><strong>Used in:</strong> {chem.primaryUse}</div>
                <div><strong>Cobalt:</strong> {chem.cobaltContent}</div>
                <div><strong>Life:</strong> {chem.lifespan}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
