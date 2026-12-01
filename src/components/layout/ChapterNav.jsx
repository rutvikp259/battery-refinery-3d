import { useState } from 'react';
import { chapters } from '../../data/chapters';
import { useSection } from '../../hooks/useApp';
import { smoothScrollTo } from '../../utils/scrollTo';

export default function ChapterNav() {
  const { currentSection } = useSection();
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <nav
      className="fixed right-2.5 2xl:right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-1"
      aria-label="Chapter quick navigation"
    >
      {chapters.map((ch) => {
        const isActive = currentSection === ch.id;
        return (
          <div
            key={ch.id}
            className="relative flex items-center"
            onMouseEnter={() => setHoveredId(ch.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {hoveredId === ch.id && (
              <div className="absolute right-full mr-3 whitespace-nowrap flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-deep)] text-[var(--text-on-deep)] shadow-lg pointer-events-none">
                <span className="font-mono text-[10px] opacity-75">
                  {String(ch.number).padStart(2, '0')}
                </span>
                <span className="text-xs font-medium">{ch.title}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => smoothScrollTo(ch.id)}
              onFocus={() => setHoveredId(ch.id)}
              onBlur={() => setHoveredId((prev) => (prev === ch.id ? null : prev))}
              aria-current={isActive ? 'location' : undefined}
              aria-label={`Go to Part ${ch.number}: ${ch.title}`}
              className="w-6 h-6 flex items-center justify-center cursor-pointer group"
            >
              <span
                className={`block rounded-full transition-transform duration-150 ${
                  isActive
                    ? 'w-3 h-3 bg-[var(--accent)] ring-2 ring-[var(--text-main)]/35'
                    : 'w-2 h-2 bg-[var(--text-main)]/35 group-hover:bg-[var(--text-main)]/75'
                }`}
              />
            </button>
          </div>
        );
      })}
    </nav>
  );
}
