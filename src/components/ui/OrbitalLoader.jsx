import { Play } from 'lucide-react';

/**
 * Lightweight GPU-composited spatial 3D prism + gyro ring emblem.
 * Uses pure CSS transform/opacity on 3 SVG vector shapes (zero JS loop,
 * zero text clutter, calm ambient luxury feel when 3D is paused or settling).
 */
export default function OrbitalLoader({
  mode = 'loading',
  label = '',
  onLaunch,
  minimal = false,
  animate = true,
}) {
  if (minimal) {
    return <div className="w-full h-full" />;
  }

  const isStandby = mode === 'standby';
  const runAnim = animate;

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center gap-3.5 overflow-hidden select-none bg-transparent"
      role="status"
      aria-label={label || 'Interactive 3D view'}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 60%)',
        }}
      />

      {/* Precision Spatial Gyro & Breathing Isometric 3D Prism */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full text-[var(--text-muted)] opacity-55 ${
            runAnim ? 'prism-ring-cw' : ''
          }`}
        >
          <circle
            cx="40"
            cy="40"
            r="35"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 6 2 6"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full text-[var(--accent-ink)] opacity-75 ${
            runAnim ? 'prism-ring-ccw' : ''
          }`}
        >
          <circle
            cx="40"
            cy="40"
            r="26"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="24 14 8 14"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className={`relative w-10 h-10 text-[var(--text-main)] ${
            runAnim ? 'prism-core-breathe' : ''
          }`}
        >
          {/* Isometric 3D Hex Cube Silhouette */}
          <path
            d="M20 6L32 13V27L20 34L8 27V13L20 6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M20 20V34M20 20L32 13M20 20L8 13"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2.6" fill="var(--accent-ink)" />
        </svg>
      </div>

      {isStandby && onLaunch && (
        <button
          type="button"
          onClick={onLaunch}
          className="relative z-10 tactile-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold shadow-lg cursor-pointer hover:opacity-95"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Play 3D</span>
        </button>
      )}
    </div>
  );
}
