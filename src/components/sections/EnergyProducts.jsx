import { useState } from 'react';
import { Sun, Home, Server, Truck, RefreshCw } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import EnergySystems3D from '../three/EnergySystems3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[8];

const ENERGY_PRODUCTS = [
  {
    id: 'solar-ev-charger',
    Icon: Sun,
    name: '20 kW Solar + Battery EV Station',
    power: '20 kW',
    deployed: 'Public & Campus EV Hubs',
    telemetry: 'Day: Solar → Second-Life Rack · Night: Rack → EV or Home',
    description: 'Stores daytime solar in second-life cells to charge EVs at night without grid upgrades.',
    points: ['Off-grid solar storage', 'Nighttime EV fast feed', 'Powers home load when idle', 'Live IoT daily logs'],
  },
  {
    id: 'home-inverter',
    Icon: Home,
    name: '1 kW Wall-Mounted Home Inverter',
    power: '1 kW',
    deployed: 'In-House Facility & Partners',
    telemetry: 'Wall-Mounted Lithium · Powers CCTV, Wi-Fi & Auxiliary Loads',
    description: 'Sleek wall-mounted lithium inverter running facility cameras, Wi-Fi, and light backup.',
    points: ['Replaces lead-acid', 'Compact wall mount', 'CCTV & Wi-Fi backup', 'Graded lithium cells'],
  },
  {
    id: 'generator',
    Icon: Server,
    name: '50–100 KVA Clean Backup Generator',
    power: '50–100 KVA',
    deployed: 'Banks, Hospitals & Schools',
    telemetry: '6 Hours Continuous Backup · Zero Diesel · Custom In-House PCB',
    description: 'Quiet custom-electronics power unit replacing diesel generators for commercial sites.',
    points: ['6-hr backup runtime', 'Zero diesel fuel', 'Zero exhaust fumes', 'Custom in-house PCB'],
  },
  {
    id: 'highway-charger',
    Icon: Truck,
    name: '30 kW Highway Mobile Rescue Charger',
    power: '30 kW',
    deployed: 'Highway Assistance Trucks',
    telemetry: 'Battery-to-Battery Boost · 10–15 min → +50–60 km Range',
    description: 'Mobile battery-to-battery fast boost delivering roadside EV range without towing.',
    points: ['Roadside mobile boost', '+50–60 km in 10–15 min', 'Avoids vehicle towing', 'Protects empty packs'],
  },
];

export default function EnergyProducts() {
  const [activeId, setActiveId] = useState('solar-ev-charger');
  const activeProd = ENERGY_PRODUCTS.find((p) => p.id === activeId) || ENERGY_PRODUCTS[0];

  const cycleNextSystem = () => {
    const idx = ENERGY_PRODUCTS.findIndex((p) => p.id === activeId);
    const next = ENERGY_PRODUCTS[(idx + 1) % ENERGY_PRODUCTS.length];
    setActiveId(next.id);
  };

  return (
    <SectionWrapper id="energy-products" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Second-Life Builds"
        title="Real Power Systems From Reused Cells"
        subtitle="Instead of tossing 60–80% healthy batteries, they power solar EV chargers, home backups, generators, and rescue trucks."
      />

      {/* Pure 3D Product Stage */}
      <GlassStageFrame tiltStrength={2.2} className="stage-glass overflow-hidden mb-8 relative">
        <button
          type="button"
          onClick={(e) => {
            wakeSection3D(e.currentTarget);
            cycleNextSystem();
          }}
          className="tactile-btn absolute top-3.5 left-3.5 max-w-[calc(100%-8.5rem)] z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold shadow-md cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Next System · {activeProd.power}</span>
        </button>

        <div className="h-[340px] sm:h-[380px] relative">
          <EnergySystems3D activeId={activeId} />
        </div>
      </GlassStageFrame>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ENERGY_PRODUCTS.map((prod) => {
          const Icon = prod.Icon;
          const isSelected = prod.id === activeId;
          return (
            <button
              key={prod.id}
              type="button"
              onClick={(e) => {
                wakeSection3D(e.currentTarget);
                setActiveId(prod.id);
              }}
              aria-pressed={isSelected}
              className={`tactile-btn text-left p-6 rounded-2xl border flex flex-col justify-between cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--accent)] shadow-lg ring-1 ring-[var(--accent)]'
                  : 'clean-card text-[var(--text-main)] hover:border-[var(--text-muted)]'
              }`}
            >
              <div>
                <div
                  className={`flex items-start justify-between gap-4 pb-4 mb-4 border-b ${
                    isSelected ? 'border-[var(--border-deep)]' : 'border-[var(--border-line)]'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                          : 'bg-[var(--bg-deep)] text-[var(--accent-on-deep)]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-xs ${
                          isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {prod.deployed}
                      </div>
                      <h3
                        className={`text-lg sm:text-xl font-bold mt-0.5 ${
                          isSelected ? 'text-[var(--text-on-deep)]' : 'text-[var(--text-main)]'
                        }`}
                      >
                        {prod.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                        : 'bg-[var(--accent-soft)] text-[var(--text-main)]'
                    }`}
                  >
                    {prod.power}
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {prod.description}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t ${
                  isSelected ? 'border-[var(--border-deep)]' : 'border-[var(--border-line)]'
                }`}
              >
                {prod.points.map((pt) => (
                  <div
                    key={pt}
                    className={`text-xs flex items-start gap-2 ${
                      isSelected ? 'text-[var(--text-on-deep)]' : 'text-[var(--text-main)]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                        isSelected ? 'bg-[var(--accent)]' : 'bg-[var(--bg-deep)]'
                      }`}
                    />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
