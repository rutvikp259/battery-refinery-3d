import { chapters } from '../../data/chapters';
import { useSection } from '../../hooks/useApp';
import { useInView } from '../../hooks/useInView';
import { smoothScrollTo } from '../../utils/scrollTo';

export default function FluidMarquee() {
  const { setCurrentSection } = useSection();
  const { ref, isInView } = useInView({ threshold: 0, rootMargin: '100px 0px' });

  const jumpTo = (id) => {
    smoothScrollTo(id);
    setCurrentSection(id);
  };

  const trackItems = [...chapters, ...chapters];

  return (
    <div
      ref={ref}
      aria-label="Interactive chapter strip"
      className={`relative overflow-hidden border-y border-[var(--border-line)] bg-[var(--bg-card)]/90 py-3 select-none ${
        isInView ? '' : 'marquee-paused'
      }`}
    >
      {/* Left & right soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[var(--bg-page)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[var(--bg-page)] to-transparent" />

      <div className="fluid-marquee-track flex items-center gap-3 w-max">
        {trackItems.map((ch, idx) => {
          const isDuplicate = idx >= chapters.length;
          return (
            <button
              key={`${ch.id}-${idx}`}
              type="button"
              onClick={() => jumpTo(ch.id)}
              aria-hidden={isDuplicate || undefined}
              tabIndex={isDuplicate ? -1 : 0}
              className="tactile-btn inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-page)]/95 hover:border-[var(--accent)] text-xs font-medium text-[var(--text-main)] whitespace-nowrap cursor-pointer"
            >
              <span className="font-mono text-[11px] font-bold text-[var(--accent-on-deep)] bg-[var(--bg-deep)] px-1.5 py-0.5 rounded-md">
                {ch.number}
              </span>
              <span>{ch.shortTitle || ch.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
