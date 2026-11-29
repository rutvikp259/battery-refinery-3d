import { chapters } from '../../data/chapters';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-t border-[var(--border-deep)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border-deep)]">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center font-mono text-xs font-bold">
                LR
              </div>
              <span className="text-base font-bold">Lithium-Ion Refinery Guide</span>
            </div>
            <p className="text-sm text-[var(--text-on-deep-muted)] leading-relaxed max-w-md">
              An interactive visual and audio walkthrough showing how a modern lithium-ion battery
              recycling and refining factory operates — from cell testing and second-life sorting to
              chemical metal recovery.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-on-deep-muted)] mb-4">
              All 12 Parts
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {chapters.map((ch) => (
                <li key={ch.id}>
                  <button
                    onClick={() => scrollTo(ch.id)}
                    className="text-xs text-[var(--text-on-deep-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer text-left truncate max-w-full"
                  >
                    {String(ch.number).padStart(2, '0')}. {ch.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs text-[var(--text-on-deep-muted)]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-on-deep)] mb-3">
              Process Overview
            </h4>
            <p>Physical Pre-Processing: Black Mass</p>
            <p>Chemical Refining: Hydrometallurgy</p>
            <p>Recovery Rate: 94–95% Battery Grade</p>
            <p>Scale: 5,000 MT/yr → 1,00,000 MT goal</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--text-on-deep-muted)]">
          <span>© {CURRENT_YEAR} Lithium-Ion Battery Recycling Educational Guide</span>
          <span>94–95% Material Recovery · Audio + 3D Learning</span>
        </div>
      </div>
    </footer>
  );
}
