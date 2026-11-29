import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FlaskConical, Cpu, Sliders, Wrench } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import AutomationPlant3D from '../three/AutomationPlant3D';
import { chapters } from '../../data/chapters';
import { useApp } from '../../hooks/useApp';

const pilotChapter = chapters[9];
const autoChapter = chapters[10];

const SCALE_DATA = [
  { stage: '2020 Lab', score: 16, label: 'Gram Scale R&D', fill: '#64748B' },
  { stage: '2022 Pilot', score: 42, label: '50 kg/day (~18 tons/yr)', fill: '#3B82F6' },
  { stage: 'Commercial', score: 74, label: '5,000 tons/yr', fill: '#0B3048' },
  { stage: 'Goal', score: 100, label: '1,00,000 metric tons', fill: '#22C55E' },
];

const CHEMISTRY_RECIPES = {
  NMC: {
    id: 'NMC',
    assay: 'EV & High-Energy Mix (Ni · Mn · Co)',
    temp: '85°C',
    duration: '2.5 hrs',
    outputs: 'Graphite → Ni/Co/Mn Sulfates + Li₂CO₃',
    color: '#3B82F6',
  },
  LFP: {
    id: 'LFP',
    assay: 'Zero-Cobalt Mix (Li · Fe · P)',
    temp: '75°C',
    duration: '1.8 hrs',
    outputs: 'Graphite → Selective Li₂CO₃ + FePO₄',
    color: '#22C55E',
  },
  LCO: {
    id: 'LCO',
    assay: 'Phone & Laptop Mix (High Cobalt)',
    temp: '90°C',
    duration: '3.0 hrs',
    outputs: 'Graphite → Cobalt Sulfate + Li₂CO₃',
    color: '#A855F7',
  },
};

const SOP_STEPS = [
  {
    step: '01',
    Icon: FlaskConical,
    title: 'Bag-Up & Lab Assay',
    desc: 'Daily black mass differs (say 20% cobalt vs 2.5%). The bag-up feeder charges the slurry tank while the lab tests the batch.',
  },
  {
    step: '02',
    Icon: Cpu,
    title: 'SCADA Reads Lab Data',
    desc: 'The PLC control panel fetches lab assay numbers automatically and loads the chemistry-agnostic batch equation.',
  },
  {
    step: '03',
    Icon: Sliders,
    title: '6 kL Steam Boiler Reactors',
    desc: 'Automated SOP controls acid dosing, water ratio, and reactor temperature across 6 kL steam-heated leaching tanks.',
  },
  {
    step: '04',
    Icon: Wrench,
    title: 'Filter Press & FRP Recovery',
    desc: 'Filter press captures pure Graphite first; clarified liquid flows down blue FRP pipes to lower-floor extraction tanks.',
  },
];

export default function SmartAutomation() {
  const { activeTheme } = useApp();
  const [activeStep, setActiveStep] = useState(0);
  const [chemistry, setChemistry] = useState('NMC');

  const isDark = activeTheme?.isDark;
  const chartTickColor = isDark ? '#B0E0E6' : '#476351';
  const chartAxisColor = isDark ? '#2D426B' : '#D8D1BE';
  const activeRecipe = CHEMISTRY_RECIPES[chemistry] || CHEMISTRY_RECIPES.NMC;
  const currentSop = SOP_STEPS[activeStep] || SOP_STEPS[0];

  return (
    <>
      <SectionWrapper id="pilot-plant">
        <SectionTitle
          number={pilotChapter.number}
          label="How It Grew Step by Step"
          title="2 Years in Lab, 1 Year Pilot, Then Full Factory"
          subtitle="With no ready-made blueprint or budget for expensive outside consultants, the engineering team built and proved every stage from grams to thousands of tons."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                tag: '2020 – 2022',
                title: 'Lab Research',
                metric: 'Grams / Day',
                desc: 'Two full years experimenting in flasks to prove each metal can be separated cleanly.',
              },
              {
                tag: '2022 – 2023',
                title: 'In-House Pilot',
                metric: '50 kg / Day',
                desc: 'Built internally with magnetic pumps and self-molded fiberglass tanks to prove scalability.',
              },
              {
                tag: '2024 Onward',
                title: 'Commercial Plant',
                metric: '5,000 Tons / Yr',
                desc: 'Handles NMC, LFP, and LCO batteries automatically using the validated pilot design.',
              },
            ].map((item) => (
              <div key={item.tag} className="clean-card p-5 flex flex-col justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[11px] font-semibold text-[var(--text-main)]">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-main)] mt-3">{item.title}</h3>
                  <div className="text-xl font-bold font-mono text-[var(--text-main)] my-2">
                    {item.metric}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 clean-card p-5 sm:p-6 flex flex-col justify-between">
            <div className="mb-3">
              <div className="text-xs font-semibold text-[var(--text-muted)]">Growth Journey</div>
              <h4 className="text-base font-bold text-[var(--text-main)] mt-0.5">
                From Grams → 50 kg/day → 5,000 → 1,00,000 Tons
              </h4>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SCALE_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <XAxis
                    dataKey="stage"
                    tick={{ fill: chartTickColor, fontSize: 10 }}
                    axisLine={{ stroke: chartAxisColor }}
                    tickLine={false}
                  />
                  <YAxis domain={[0, 100]} hide />
                  <Tooltip
                    formatter={(_, __, props) => [props.payload.label, 'Capacity']}
                    cursor={{ fill: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(11,48,72,0.05)' }}
                    contentStyle={{
                      backgroundColor: isDark ? '#1A2744' : '#FFFFFF',
                      border: `1px solid ${chartAxisColor}`,
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: isDark ? '#F1F5F9' : '#143320',
                    }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                    {SCALE_DATA.map((entry) => (
                      <Cell key={entry.stage} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="automation" alt={true}>
        <SectionTitle
          number={autoChapter.number}
          label="Smart Factory Control"
          title="Works Automatically for Any Battery Type"
          subtitle="Switch incoming batch chemistry or click any plant zone below to watch the automated SCADA line, 6 kL boiler reactors, and blue FRP recovery pipes respond in 3D."
        />

        {/* Interactive 3D Plant Automation Digital Twin */}
        <div className="deep-card ambient-stage-glow overflow-hidden mb-8">
          <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: activeRecipe.color }}
              />
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-on-deep)]">
                3D SCADA Plant · Step {currentSop.step}: {currentSop.title}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-mono text-[var(--text-on-deep-muted)] mr-1">
                Batch Chemistry:
              </span>
              {Object.values(CHEMISTRY_RECIPES).map((rec) => {
                const isSelected = rec.id === chemistry;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setChemistry(rec.id)}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-bold cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-text)] shadow-sm'
                        : 'bg-black/30 text-[var(--text-on-deep-muted)] border border-[var(--border-deep)] hover:text-white'
                    }`}
                  >
                    {rec.id}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-[340px] sm:h-[380px] relative">
            <AutomationPlant3D activeStep={activeStep} chemistry={chemistry} />

            {/* Live SCADA SOP Telemetry Overlay */}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 px-3.5 py-2 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10 text-[11px] font-mono text-white flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                Recipe: <strong style={{ color: activeRecipe.color }}>{activeRecipe.id}</strong> ({activeRecipe.assay})
              </span>
              <span>
                Temp: <strong className="text-[var(--accent)]">{activeRecipe.temp}</strong>
              </span>
              <span>
                Cycle: <strong>{activeRecipe.duration}</strong>
              </span>
              <span className="hidden md:inline text-white/80">{activeRecipe.outputs}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {SOP_STEPS.map((item, idx) => {
            const Icon = item.Icon;
            const isSelected = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`tactile-btn text-left p-5 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--accent)] shadow-md ring-1 ring-[var(--accent)]'
                    : 'clean-card text-[var(--text-main)] hover:border-[var(--text-muted)]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    Step {item.step}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                        : 'bg-[var(--bg-deep)] text-[var(--accent)]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3
                  className={`text-base font-bold mb-1.5 ${
                    isSelected ? 'text-[var(--text-on-deep)]' : 'text-[var(--text-main)]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>

        <div className="deep-card p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold">
              100% Built In-House
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-[var(--text-on-deep)] mt-3 mb-2">
              Even the Blue Pipes, Tanks &amp; Molds Are Made On-Site
            </h4>
            <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed">
              Except for industrial filter presses and steam-heated reactors, the team molds its own
              acid-proof fiberglass (FRP / vinyl-ester FRV) tanks, extraction boxes, and blue
              process pipes — with a massive back-end chemical recovery floor right underneath.
            </p>
          </div>
          <div className="md:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-black/25 border border-[var(--border-deep)]">
              <div className="text-[11px] text-[var(--text-on-deep-muted)]">Batch Reactor</div>
              <div className="text-xl font-bold font-mono text-[var(--accent)] mt-0.5">6 kL</div>
            </div>
            <div className="p-3.5 rounded-xl bg-black/25 border border-[var(--border-deep)]">
              <div className="text-[11px] text-[var(--text-on-deep-muted)]">Supported Cells</div>
              <div className="text-sm font-bold font-mono text-white mt-1.5">NMC · LFP · LCO</div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
