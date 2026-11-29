import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import BatteryAnatomy3D from '../three/BatteryAnatomy3D';
import { chapters } from '../../data/chapters';

const chapter = chapters[2];

const ANATOMY_LAYERS = [
  {
    id: 'casing',
    index: '01',
    name: 'Outer Metal Casing',
    material: 'Protective aluminium or steel body',
    color: '#64748B',
    simpleSummary: 'The outer body you hold in your hand.',
    detail:
      'Holds all the rolled or flat-cut sheets tightly sealed inside against air, water, and impact.',
    recyclingPath: 'Cut open and separated as metal scrap before chemical recovery.',
  },
  {
    id: 'cathode',
    index: '02',
    name: 'Positive Electrode (Aluminium Foil + Powder)',
    material: 'Aluminium foil coated on both sides',
    color: '#3B82F6',
    simpleSummary: 'Scratch off the black powder coating and shiny silver aluminium is inside.',
    detail:
      'Lithium, Nickel, and Cobalt are mixed in specific ratios and pasted onto both sides of thin aluminium foil. Click "Scratch Coating" in 3D to see the foil underneath.',
    recyclingPath: 'Coating powder becomes Black Mass; aluminium foil is recovered cleanly.',
  },
  {
    id: 'separator',
    index: '03',
    name: 'Plastic Separator Sheet',
    material: 'Thin porous plastic sheet',
    color: '#CBD5E1',
    simpleSummary: 'Keeps positive and negative foils apart so the battery never short-circuits.',
    detail:
      'A microscopic porous plastic film that blocks direct foil contact while letting lithium ions pass freely.',
    recyclingPath: 'Separated out physically during shredding and filtering.',
  },
  {
    id: 'anode',
    index: '04',
    name: 'Negative Electrode (Copper Foil + Graphite)',
    material: 'Copper foil coated on both sides with graphite',
    color: '#D97706',
    simpleSummary: 'Pure copper foil coated with dark graphite carbon.',
    detail:
      'Stores lithium ions while charging and releases them as you use your watch, earphone, phone, laptop, or EV.',
    recyclingPath: 'Copper foil is separated mechanically; graphite is recovered first during filtering.',
  },
  {
    id: 'electrolyte',
    index: '05',
    name: 'Liquid Electrolyte',
    material: 'Conductive liquid filling the cell',
    color: '#22C55E',
    simpleSummary: 'The liquid medium that ions swim across between both foils.',
    detail:
      'Every lithium cell — even inside tiny earphones and smartwatches — uses this exact same four-part build, simply cut to smaller or larger sizes.',
    recyclingPath: 'Safely handled during pre-treatment before metal extraction.',
  },
];

export default function BatteryAnatomy() {
  const [selectedId, setSelectedId] = useState('cathode');
  const [spread, setSpread] = useState(true);
  const [scratched, setScratched] = useState(true);

  const active = ANATOMY_LAYERS.find((l) => l.id === selectedId) || ANATOMY_LAYERS[1];

  return (
    <SectionWrapper id="battery-architecture" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Same Design Everywhere"
        title="What Is Actually Inside a Lithium Battery?"
        subtitle="Even inside an earphone, watch, phone, or electric bus — every lithium battery has the exact same four layers rolled or stacked together."
      />

      {/* Interactive Layer Controls + 3D Foil Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="deep-card ambient-stage-glow overflow-hidden">
            <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--text-on-deep)]">
                3D Layer Stack · {active.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScratched((s) => !s)}
                  className={`tactile-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                    scratched
                      ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                      : 'bg-[var(--bg-deep-soft)] text-[var(--text-on-deep)]'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  {scratched ? 'Coating Scratched' : 'Scratch Coating'}
                </button>
                <button
                  type="button"
                  onClick={() => setSpread((p) => !p)}
                  className="tactile-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-deep-soft)] text-[var(--text-on-deep)] text-[11px] font-semibold cursor-pointer"
                >
                  <Layers className="w-3 h-3" />
                  {spread ? 'Stack Tight' : 'Spread Layers'}
                </button>
              </div>
            </div>

            <div className="relative z-10 h-[270px] sm:h-[310px]">
              <BatteryAnatomy3D selectedId={selectedId} spread={spread} scratched={scratched} />
            </div>
          </div>

          {/* Clickable Layer Selector List */}
          <div className="clean-card p-4 space-y-2">
            {ANATOMY_LAYERS.map((layer) => {
              const isSelected = layer.id === selectedId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  className={`tactile-btn w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)]'
                      : 'bg-[var(--bg-alt)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-3 h-8 rounded-full shrink-0"
                      style={{ backgroundColor: layer.color }}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">
                        {layer.index}. {layer.name}
                      </div>
                      <div
                        className={`text-xs truncate ${
                          isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {layer.material}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Layer Inspector */}
        <div className="lg:col-span-6 deep-card p-6 sm:p-7 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-deep)]">
                <div>
                  <div className="text-xs text-[var(--text-on-deep-muted)]">Layer {active.index}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-on-deep)] mt-0.5">
                    {active.name}
                  </h3>
                </div>
                <div
                  className="w-9 h-9 rounded-xl border border-white/20 shrink-0"
                  style={{ backgroundColor: active.color }}
                />
              </div>

              <p className="text-sm sm:text-base font-semibold text-[var(--accent)]">
                {active.simpleSummary}
              </p>

              <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed">
                {active.detail}
              </p>

              <div className="p-4 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-xs font-semibold text-[var(--accent)] mb-1">
                  What Happens During Recycling?
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-on-deep)] leading-relaxed">
                  {active.recyclingPath}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
