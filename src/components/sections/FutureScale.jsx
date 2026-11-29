import { ArrowUp } from 'lucide-react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import { chapters } from '../../data/chapters';

const futureChapter = chapters[11];
const journeyChapter = chapters[9];

const SCALE_HIGHLIGHTS = [

  { label: 'Current Capacity', value: '5,000 tons/year' },
  { label: 'Target Capacity', value: '1,00,000 tons/year' },
  { label: 'External Equipment Reliance', value: 'Minimal (In-House)' },
  { label: 'Scale-Up Time', value: '4 years' },
  { label: 'Mining Stress Reduction', value: 'Significant' },
];

export default function FutureScale() {
  const timeline = journeyChapter?.timeline || [];

  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionWrapper id="future">
      <SectionTitle
        number={futureChapter.number}
        label="Looking Ahead"
        title="Scaling to 1,00,000 Tons — Built With Local Machinery"
        subtitle="Because the refinery builds its own fiberglass molds and chemical tanks in-house, larger plants can be replicated rapidly without depending on imported equipment."
      />

      <div className="clean-card p-6 sm:p-8 mb-8">
        <div className="text-xs font-semibold text-[var(--text-muted)] pb-4 mb-6 border-b border-[var(--border-line)]">
          4-Year Journey (2020 – 2025+)
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {timeline.map((item, idx) => (
            <div
              key={item.year}
              className="p-4 rounded-2xl bg-[var(--bg-alt)] border border-[var(--border-line)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-deep)] text-[var(--accent)] font-mono text-xs font-bold">
                  {item.year}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Step 0{idx + 1}
                </span>
              </div>
              <h4 className="text-base font-bold text-[var(--text-main)] mb-1">{item.event}</h4>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {SCALE_HIGHLIGHTS.map((stat) => (
          <div key={stat.label} className="clean-card p-5">
            <div className="text-xs text-[var(--text-muted)]">{stat.label}</div>
            <div className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="deep-card p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-[var(--accent)] mb-2">
            Complete Refinery Lifecycle
          </div>
          <p className="text-lg sm:text-xl font-bold text-[var(--text-on-deep)] leading-snug">
            Four years from lab bench to full commercial hydrometallurgy — turning discarded
            batteries back into Lithium, Cobalt, Nickel, Manganese, and Graphite in a closed loop.
          </p>
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold uppercase tracking-wider cursor-pointer hover:opacity-90 transition-opacity shrink-0"
        >
          Back to Top
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </SectionWrapper>
  );
}
