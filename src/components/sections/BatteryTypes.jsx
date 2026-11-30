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
  mobile: 'Thin foil-laminate pouch with zero wasted housing space.',
  laptop: 'Rigid 18650 steel cylinder cans welded with nickel strips.',
  'two-wheeler': 'Compact high-density module frame for scooter packs.',
  'four-wheeler': 'Thick prismatic or cylindrical EV cells linked by copper busbars.',
  bus: 'Heavy transit modules built for 200–400 kWh packs.',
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
        title="Battery Formats & Chemistries"
        subtitle="Compare five real-world cell shapes and four core lithium chemistries in 3D."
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
          <div className="relative z-10 h-[290px] sm:h-[340px]">
            <BatteryTypes3D activeId={selectedId} />
          </div>

          <div className="relative z-10 px-5 py-3.5 border-t border-[var(--border-deep)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCell?.id}
                initial={{ opacity: 0.9, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.9, y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <div className="text-xs sm:text-sm text-[var(--text-on-deep)] font-semibold">
                  {activeCell?.cellType} · <span className="text-[var(--text-on-deep-muted)] font-normal">{STRUCTURAL_NOTES[activeCell?.id]}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-mono text-xs font-bold shrink-0">
                  {activeCell?.capacity}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Cobalt % Chart */}
        <div className="lg:col-span-5 clean-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-[var(--text-main)] mb-1">
              Cobalt %: Phone vs. EV
            </h3>
            <p className="text-xs text-[var(--text-muted)] mb-4">
              Mobile LCO (~30% Co) vs EV NMC (~2.5% Co).
            </p>
          </div>

          <div className="h-52 w-full">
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
        </div>
      </div>

      {/* Compact 4 Chemistry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {byChemistry.map((chem) => (
          <div key={chem.id} className="clean-card p-4 space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-bold text-[var(--text-main)]">
                {chem.abbreviation}
              </span>
              <span className="font-mono text-xs text-[var(--accent)]">{chem.cobaltContent}</span>
            </div>
            <div className="text-xs font-semibold text-[var(--text-main)]">{chem.fullName}</div>
            <div className="text-xs text-[var(--text-muted)]">{chem.primaryUse}</div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
