import { Compass, Home, RefreshCw } from 'lucide-react';
import FluidBackdrop3D from '../three/FluidBackdrop3D';

const QUICK_CHAPTERS = [
  { id: 'intro', label: '01 · Labs' },
  { id: 'battery-architecture', label: '03 · Inside Cell' },
  { id: 'recycling-process', label: '05 · Shredding' },
  { id: 'chemical-extraction', label: '06 · Extraction' },
];

export default function NotFoundPage({
  code = '404',
  title = 'Section or Page Not Found',
  description = "The page or route you're looking for might have been moved or doesn't exist.",
  onGoHome,
  onExplore,
  onRetry,
}) {
  return (
    <section className="relative min-h-[78vh] w-full flex items-center justify-center overflow-hidden bg-[var(--bg-page)] px-4 sm:px-6 py-20">
      <FluidBackdrop3D />

      <div className="relative z-10 max-w-xl w-full flex flex-col items-center text-center">
        <div className="relative select-none mb-2">
          <span
            aria-hidden="true"
            className="liquid-numeral-aura pointer-events-none absolute -inset-6 rounded-full"
          />
          <h1 className="mask-fade-b liquid-numeral-fill font-['Space_Grotesk'] font-black text-[7rem] sm:text-[9.5rem] leading-none tracking-tighter">
            {code}
          </h1>
        </div>

        <h2 className="-mt-5 text-xl sm:text-3xl font-bold text-[var(--text-main)] tracking-tight mb-2.5">
          {title}
        </h2>

        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-md mb-7">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={onGoHome}
            className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] font-semibold text-sm shadow-md cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Go Home</span>
          </button>

          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-line)] text-[var(--text-main)] font-semibold text-sm cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onExplore?.('intro')}
              className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-line)] text-[var(--text-main)] font-semibold text-sm cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Chapters</span>
            </button>
          )}
        </div>

        {onExplore && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onExplore(ch.id)}
                className="px-3 py-1 rounded-full bg-[var(--bg-card)]/85 border border-[var(--border-line)] font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                {ch.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
