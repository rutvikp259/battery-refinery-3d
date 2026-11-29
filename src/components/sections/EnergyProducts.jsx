import { useState } from 'react';
import { Sun, Home, Server, Truck, RefreshCw } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import EnergySystems3D from '../three/EnergySystems3D';
import { chapters } from '../../data/chapters';

const chapter = chapters[8];

const ENERGY_PRODUCTS = [
  {
    id: 'solar-ev-charger',
    Icon: Sun,
    name: '20 kW Solar + Battery EV Station',
    power: '20 kW',
    deployed: 'Public & Campus EV Hubs',
    telemetry: 'Day: Solar → Second-Life Rack · Night: Rack → EV or Home',
    description:
      'If you buy an electric car, you do not have to pay to upgrade your home grid connection. Solar panels store daylight power in second-life batteries, then charge your car at night — or power your home when the car is away.',
    points: [
      'No extra grid connection needed',
      'Daytime solar stored for evening EV charging',
      'Can power your home too',
      'Live IoT daily energy tracking',
    ],
  },
  {
    id: 'home-inverter',
    Icon: Home,
    name: '1 kW Wall-Mounted Home Inverter',
    power: '1 kW',
    deployed: 'In-House Facility & Partners',
    telemetry: 'Wall-Mounted Lithium · Powers CCTV, Wi-Fi & Auxiliary Loads',
    description:
      'A sleek wall-mounted lithium inverter built from second-life cells. Across the plant it runs CCTV cameras, Wi-Fi, and auxiliary loads — supplied to partner fleets or used in-house rather than sold directly to retail consumers.',
    points: [
      'Replaces bulky lead-acid inverters',
      'Powers cameras, Wi-Fi & backup loads',
      'Single compact wall unit',
      'Built for partners & internal use',
    ],
  },
  {
    id: 'generator',
    Icon: Server,
    name: '50–100 KVA Clean Backup Generator',
    power: '50–100 KVA',
    deployed: 'Banks, Hospitals & Schools',
    telemetry: '6 Hours Continuous Backup · Zero Diesel · Custom In-House PCB',
    description:
      'Built with custom in-house power electronics to replace noisy, polluting diesel generators (DG). Delivers 6 hours of continuous backup power with zero diesel cost and zero exhaust.',
    points: [
      'Replaces 50–100 KVA diesel generators',
      '6 hours continuous backup',
      'Zero diesel fuel expense',
      'In-house designed electronics',
    ],
  },
  {
    id: 'highway-charger',
    Icon: Truck,
    name: '30 kW Highway Mobile Rescue Charger',
    power: '30 kW',
    deployed: 'Highway Assistance Trucks',
    telemetry: 'Battery-to-Battery Boost · 10–15 min → +50–60 km Range',
    description:
      'If an electric car hits 0% on a highway, you normally have to tow it. Instead, a rescue truck carries this battery-to-battery fast charger directly to your car — 10 to 15 minutes gives 50 to 60 km of range to reach the nearest station.',
    points: [
      'Battery-to-battery mobile charging',
      '50–60 km range in 10–15 minutes',
      'Saves towing costs & delays',
      'Protects battery from deep 0% drain',
    ],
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
        label="Clean Energy Products"
        title="Complete Energy Systems Made From Second-Life Cells"
        subtitle="Custom in-house power electronics turn graded lithium cells into solar EV stations, backup generators, and roadside rescue chargers. Select any product below to inspect it in 3D."
      />

      {/* Interactive 3D Product Stage */}
      <div className="deep-card ambient-stage-glow overflow-hidden mb-8">
        <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-mono text-xs font-bold">
              {activeProd.power}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[var(--text-on-deep)]">
              3D System Preview · {activeProd.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11px] font-mono text-[var(--text-on-deep-muted)]">
              Click any product card below · Drag to orbit
            </span>
            <button
              type="button"
              onClick={cycleNextSystem}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Next System</span>
            </button>
          </div>
        </div>

        <div className="h-[340px] sm:h-[380px] relative">
          <EnergySystems3D activeId={activeId} />

          <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3 py-1.5 rounded-xl bg-black/55 backdrop-blur-sm border border-white/10 text-[11px] font-mono text-white">
            {activeProd.telemetry}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ENERGY_PRODUCTS.map((prod) => {
          const Icon = prod.Icon;
          const isSelected = prod.id === activeId;
          return (
            <button
              key={prod.id}
              type="button"
              onClick={() => setActiveId(prod.id)}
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
                          : 'bg-[var(--bg-deep)] text-[var(--accent)]'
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
