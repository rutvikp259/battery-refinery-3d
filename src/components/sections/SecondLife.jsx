import { useState } from 'react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import { chapters } from '../../data/chapters';

const chapter = chapters[7];

const SOH_BINS = [
  {
    id: 'high',
    range: '80–100% Health',
    sampleMah: '3,669 mAh tested',
    route: 'E-Rickshaws & Light EVs',
    life: '3–5+ Extra Years',
    color: '#22C55E',
    note: 'Cells taken from retired car or bus packs that still hold near-full capacity are grouped into matched boxes for light mobility.',
  },
  {
    id: 'mid',
    range: '60–80% Health',
    sampleMah: '2,840 mAh tested',
    route: 'Toys, Street Lights & Energy Storage',
    life: '3–5 Extra Years',
    color: '#3B82F6',
    note: 'Too weak for high-speed cars, but ideal for solar street lights, toys, home inverters, and stationary battery storage.',
  },
  {
    id: 'low',
    range: '40–60% Health',
    sampleMah: '1,950 mAh tested',
    route: 'Cameras, Wi-Fi & Light Backup',
    life: '1–3 Extra Years',
    color: '#F59E0B',
    note: 'Sorted into steady low-power backup boxes — powering facility security cameras and Wi-Fi systems.',
  },
  {
    id: 'eol',
    range: 'Below 40% Health',
    sampleMah: 'End of Life',
    route: 'Shredding & Chemical Recycling',
    life: '95% Metal Recovered',
    color: '#EF4444',
    note: 'Once cells drop too low for safe reuse, they go to shredding, black mass production, and metal extraction.',
  },
];

export default function SecondLife() {
  const [selectedId, setSelectedId] = useState('mid');
  const active = SOH_BINS.find((b) => b.id === selectedId) || SOH_BINS[1];

  return (
    <SectionWrapper id="second-life">
      <SectionTitle
        number={chapter.number}
        label="Reuse Before Recycling"
        title="Giving 60–80% Healthy Batteries a Second Life"
        subtitle="Car and bus batteries retire at 80% health — still too good to shred. Refineries dismantle packs, test every cell individually, and sort them by capacity for 3 to 5 more years of use."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 clean-card p-5 sm:p-6 space-y-3">
          <div className="text-xs font-semibold text-[var(--text-muted)] pb-2 border-b border-[var(--border-line)]">
            Select a sorting box (100 / 80 / 70 / 60% health) to see where those cells go
          </div>

          {SOH_BINS.map((bin, idx) => {
            const isSelected = bin.id === selectedId;
            const barPercent = 95 - idx * 22;
            return (
              <button
                key={bin.id}
                type="button"
                onClick={() => setSelectedId(bin.id)}
                className={`tactile-btn w-full p-4 rounded-2xl border text-left cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-md'
                    : 'bg-[var(--bg-alt)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-sm font-bold">{bin.range}</span>
                  <span
                    className={`text-xs ${
                      isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {bin.route}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/15 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${barPercent}%`, backgroundColor: bin.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="deep-card p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-deep)]">
              <div>
                <div className="text-xs text-[var(--text-on-deep-muted)]">Selected Group</div>
                <h3 className="text-xl font-bold text-[var(--text-on-deep)] mt-0.5">{active.range}</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-mono text-xs font-bold">
                {active.sampleMah}
              </span>
            </div>

            <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed">{active.note}</p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Best Use</div>
                <div className="text-xs font-bold text-white mt-1">{active.route}</div>
              </div>
              <div className="p-3 rounded-xl bg-black/25 border border-[var(--border-deep)]">
                <div className="text-[11px] text-[var(--text-on-deep-muted)]">Second-Life Span</div>
                <div className="text-xs font-bold text-[var(--accent)] mt-1">{active.life}</div>
              </div>
            </div>
          </div>

          <div className="clean-card p-5">
            <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[11px] font-semibold text-[var(--text-main)]">
              Real-World Example · Campus Station
            </span>
            <h4 className="text-base font-bold text-[var(--text-main)] mt-2.5 mb-1.5">
              Solar + Second-Life EV Charging Station
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Deployed at a university campus using graded second-life batteries, connected to an
              IoT system that tracks daily solar power generated and EV charging live.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
