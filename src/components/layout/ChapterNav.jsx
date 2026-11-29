import { useState } from 'react';
import { chapters } from '../../data/chapters';
import { useApp } from '../../hooks/useApp';

export default function ChapterNav() {
  const { currentSection } = useApp();
  const [hoveredId, setHoveredId] = useState(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed right-3 2xl:right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-2"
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
              onClick={() => scrollTo(ch.id)}
              aria-label={`Go to Part ${ch.number}: ${ch.title}`}
              className="p-1 cursor-pointer group"
            >
              <span
                className={`block rounded-full transition-all duration-150 ${
                  isActive
                    ? 'w-3 h-3 bg-[var(--bg-deep)] ring-2 ring-[var(--accent)]'
                    : 'w-2 h-2 bg-[var(--border-line)] group-hover:bg-[var(--text-muted)]'
                }`}
              />
            </button>
          </div>
        );
      })}
    </nav>
  );
}
