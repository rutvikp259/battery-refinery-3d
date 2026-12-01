import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';

export default function StatCounter({ value, unit, label, note }) {
  const { ref, hasBeenInView } = useInView({ threshold: 0.05 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!hasBeenInView || typeof value !== 'number') return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(id);
    }

    let frameId;
    const duration = 850;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasBeenInView, value]);

  return (
    <div ref={ref} className="clean-card p-5 sm:p-6">
      {note && (
        <div className="text-xs font-medium text-[var(--text-muted)] mb-2">{note}</div>
      )}
      <div className="flex items-baseline gap-1.5 tabular-nums">
        <span className="text-3xl sm:text-4xl font-bold text-[var(--text-main)]">
          {typeof displayValue === 'number' ? displayValue.toLocaleString() : value}
        </span>
        {unit && (
          <span className="text-sm font-semibold text-[var(--text-muted)]">{unit}</span>
        )}
      </div>
      <div className="mt-1.5 text-sm text-[var(--text-muted)]">{label}</div>
    </div>
  );
}
