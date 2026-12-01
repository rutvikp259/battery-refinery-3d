import { Play } from 'lucide-react';

const OUTER_DOTS = Array.from({ length: 12 }, (_, i) => i);
const INNER_DOTS = Array.from({ length: 8 }, (_, i) => i);

/**
 * Minimal 21st.dev dual-ring orbital dot vortex loader + standby 3D trigger.
 * Blends directly into active light or dark UI theme surfaces.
 */
export default function OrbitalLoader({
  mode = 'loading',
  onLaunch,
  minimal = false,
}) {
  if (minimal) {
    return <div className="w-full h-full" />;
  }

  const isStandby = mode === 'standby';

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 overflow-hidden select-none bg-transparent">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 62%)',
        }}
      />

      {/* Dual Counter-Rotating Spiral Dot Matrix */}
      <div className="relative w-14 h-14 flex items-center justify-center">
        <div className="orbital-ring-cw absolute inset-0">
          {OUTER_DOTS.map((idx) => {
            const angle = (idx / OUTER_DOTS.length) * Math.PI * 2;
            const r = 22;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            return (
              <span
                key={idx}
                className="orbital-dot absolute w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                style={{
                  left: `calc(50% + ${x.toFixed(1)}px - 3px)`,
                  top: `calc(50% + ${y.toFixed(1)}px - 3px)`,
                  animationDelay: `${(idx * 0.12).toFixed(2)}s`,
                  boxShadow: '0 0 8px var(--accent)',
                }}
              />
            );
          })}
        </div>

        <div className="orbital-ring-ccw absolute inset-0">
          {INNER_DOTS.map((idx) => {
            const angle = (idx / INNER_DOTS.length) * Math.PI * 2;
            const r = 12;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            return (
              <span
                key={idx}
                className="orbital-dot absolute w-1.5 h-1.5 rounded-full bg-[var(--text-main)] opacity-75"
                style={{
                  left: `calc(50% + ${x.toFixed(1)}px - 3px)`,
                  top: `calc(50% + ${y.toFixed(1)}px - 3px)`,
                  animationDelay: `${(idx * 0.15 + 0.3).toFixed(2)}s`,
                }}
              />
            );
          })}
        </div>
      </div>

      {isStandby && onLaunch && (
        <button
          type="button"
          onClick={onLaunch}
          className="relative z-10 tactile-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold shadow-lg cursor-pointer hover:opacity-95"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Load 3D</span>
        </button>
      )}
    </div>
  );
}
