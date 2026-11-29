import { Sun, Home, Server, Truck } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import { chapters } from '../../data/chapters';

const chapter = chapters[8];

const ENERGY_PRODUCTS = [
  {
    id: 'solar-ev-charger',
    Icon: Sun,
    name: '20 kW Solar + Battery EV Station',
    power: '20 kW',
    deployed: 'Public & Campus EV Hubs',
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
  return (
    <SectionWrapper id="energy-products" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Clean Energy Products"
        title="Complete Energy Systems Made From Second-Life Cells"
        subtitle="Custom in-house power electronics turn graded lithium cells into solar EV stations, backup generators, and roadside rescue chargers."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ENERGY_PRODUCTS.map((prod) => {
          const Icon = prod.Icon;
          return (
            <div key={prod.id} className="clean-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[var(--border-line)]">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-deep)] text-[var(--accent)] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--text-muted)]">{prod.deployed}</div>
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-0.5">
                        {prod.name}
                      </h3>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--text-main)] shrink-0">
                    {prod.power}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                  {prod.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-[var(--border-line)]">
                {prod.points.map((pt) => (
                  <div key={pt} className="text-xs text-[var(--text-main)] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--bg-deep)] mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
