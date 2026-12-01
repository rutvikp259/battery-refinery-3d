import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FlaskConical, Cpu, Sliders, Wrench } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import AutomationPlant3D from '../three/AutomationPlant3D';
import EnergyFlowCanvas from '../three/EnergyFlowCanvas';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { wakeSection3D } from '../../utils/scrollActivity';

const pilotChapter = chapters[9];
const autoChapter = chapters[10];

const SCALE_DATA = [
  { stage: '2020 Lab', score: 16, label: 'Gram Scale R&D', fill: '#64748B' },
  { stage: '2022 Pilot', score: 42, label: '50 kg/day (~18 tons/yr)', fill: '#3B82F6' },
  { stage: 'Commercial', score: 74, label: '5,000 tons/yr', fill: '#0EA5E9' },
  { stage: 'Goal', score: 100, label: '1,00,000 metric tons', fill: 'var(--accent-ink)' },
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
    title: 'Bag-Up & Lab Check',
    desc: 'Daily black powder varies (say 20% cobalt vs 2.5%). A sealed feeder loads the mixing tank while the lab tests the batch.',
  },
  {
    step: '02',
    Icon: Cpu,
    title: 'Auto Recipe Computer',
    desc: 'The control screen reads lab test numbers automatically and prepares the exact heating and liquid recipe for any cell type.',
  },
  {
    step: '03',
    Icon: Sliders,
    title: 'Heated 6 kL Mixing Tanks',
    desc: 'Steam-heated steel tanks dissolve the powder at the right temperature and acid dose with no manual handling.',
  },
  {
    step: '04',
    Icon: Wrench,
    title: 'Filter Carbon & Pipes',
    desc: 'Filter presses catch pure black graphite first; clean metal liquid flows downstairs through custom acid-proof blue pipes.',
  },
];

export default function SmartAutomation() {
  const [activeStep, setActiveStep] = useState(0);
  const [chemistry, setChemistry] = useState('NMC');

  return (
    <>
      <SectionWrapper id="pilot-plant">
        <SectionTitle
          number={pilotChapter.number}
          label="How It Grew"
          title="From Small Lab Jars to Full Scale"
          subtitle="Proven step by step in-house: 2 years in lab jars, 1 year at 50 kg/day, then 5,000 tons/year."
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
              <h3 className="text-base font-bold text-[var(--text-main)] mt-0.5">
                From Grams → 50 kg/day → 5,000 → 1,00,000 Tons
              </h3>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SCALE_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <XAxis
                    dataKey="stage"
                    tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                    axisLine={{ stroke: 'var(--border-line)' }}
                    tickLine={false}
                  />
                  <YAxis domain={[0, 100]} hide />
                  <Tooltip
                    formatter={(_, __, props) => [props.payload.label, 'Capacity']}
                    cursor={{ fill: 'color-mix(in srgb, var(--text-main) 6%, transparent)' }}
                    contentStyle={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-line)',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: 'var(--text-main)',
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
          title="One System for Any Battery Mix"
          subtitle="Pick a battery chemistry below or click a step to see how the control computer adapts automatically."
        />

        {/* Pure 3D Plant Automation Digital Twin */}
        <GlassStageFrame tiltStrength={2.2} className="stage-glass overflow-hidden mb-8 relative">
          <div className="absolute top-3.5 left-3.5 right-32 z-20 flex items-center gap-1.5 flex-wrap">
            {Object.values(CHEMISTRY_RECIPES).map((rec) => {
              const isSelected = rec.id === chemistry;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={(e) => {
                    wakeSection3D(e.currentTarget);
                    setChemistry(rec.id);
                  }}
                  aria-pressed={isSelected}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-text)] shadow-sm'
                      : 'glass-pill opacity-85 hover:opacity-100'
                  }`}
                >
                  {rec.id} · {rec.temp}
                </button>
              );
            })}
          </div>

          <div className="h-[340px] sm:h-[380px] relative">
            <AutomationPlant3D activeStep={activeStep} chemistry={chemistry} />
          </div>
        </GlassStageFrame>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {SOP_STEPS.map((item, idx) => {
            const Icon = item.Icon;
            const isSelected = idx === activeStep;
            return (
                <button
                  key={item.step}
                  type="button"
                  onClick={(e) => {
                    wakeSection3D(e.currentTarget);
                    setActiveStep(idx);
                  }}
                  aria-pressed={isSelected}
                  className={`tactile-btn text-left p-5 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--accent)] shadow-md ring-1 ring-[var(--accent)]'
                      : 'clean-card text-[var(--text-main)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? 'text-[var(--accent-on-deep)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      Step {item.step}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                          : 'bg-[var(--bg-deep)] text-[var(--accent-on-deep)]'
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

        <div className="deep-card relative overflow-hidden p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <EnergyFlowCanvas />

          <div className="relative z-10 md:col-span-8">
            <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold">
              100% Built On-Site · Tap Card for Flow Pulse
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-on-deep)] mt-3 mb-2">
              Even the Blue Pipes, Tanks &amp; Molds Are Made On-Site
            </h3>
            <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed">
              Aside from industrial filter presses and heated steel reactors, the team molds its own
              acid-proof fiberglass tanks, separation boxes, and blue process pipes — connected to a
              chemical recovery floor right underneath.
            </p>
          </div>
          <div className="relative z-10 md:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-black/35 border border-[var(--border-deep)]">
              <div className="text-[11px] text-[var(--text-on-deep-muted)]">Batch Reactor</div>
              <div className="text-xl font-bold font-mono text-[var(--accent-on-deep)] mt-0.5">6 kL</div>
            </div>
            <div className="p-3.5 rounded-xl bg-black/35 border border-[var(--border-deep)]">
              <div className="text-[11px] text-[var(--text-on-deep-muted)]">Supported Cells</div>
              <div className="text-sm font-bold font-mono text-[var(--text-on-deep)] mt-1.5">NMC · LFP · LCO</div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
