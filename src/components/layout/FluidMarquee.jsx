import { chapters } from '../../data/chapters';
import { useApp } from '../../hooks/useApp';

export default function FluidMarquee() {
  const { setCurrentSection } = useApp();

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentSection(id);
    }
  };

  const trackItems = [...chapters, ...chapters];

  return (
    <div
      aria-label="Interactive chapter strip"
      className="relative overflow-hidden border-y border-[var(--border-line)] bg-[var(--bg-card)]/70 backdrop-blur-md py-3 select-none"
    >
      {/* Left & right soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[var(--bg-page)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[var(--bg-page)] to-transparent" />

      <div className="fluid-marquee-track flex items-center gap-3 w-max">
        {trackItems.map((ch, idx) => (
          <button
            key={`${ch.id}-${idx}`}
            type="button"
            onClick={() => jumpTo(ch.id)}
            className="tactile-btn inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-page)]/90 hover:border-[var(--accent)] text-xs font-medium text-[var(--text-main)] whitespace-nowrap cursor-pointer"
          >
            <span className="font-mono text-[11px] font-bold text-[var(--accent)] bg-[var(--bg-deep)] px-1.5 py-0.5 rounded-md">
              {ch.number}
            </span>
            <span>{ch.shortTitle || ch.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
