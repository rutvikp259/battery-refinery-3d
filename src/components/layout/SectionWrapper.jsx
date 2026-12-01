import { useEffect } from 'react';
import { useSection } from '../../hooks/useApp';
import { useInView } from '../../hooks/useInView';

export default function SectionWrapper({ id, children, className = '', alt = false }) {
  const { setCurrentSection } = useSection();
  const { ref: viewRef, isInView } = useInView({
    threshold: 0,
    rootMargin: '-35% 0px -45% 0px',
  });

  useEffect(() => {
    if (!isInView || !id) return undefined;
    const timer = setTimeout(() => {
      setCurrentSection(id);
    }, 90);
    return () => clearTimeout(timer);
  }, [isInView, id, setCurrentSection]);

  return (
    <section
      id={id}
      ref={viewRef}
      className={`relative border-t border-[var(--border-line)] scroll-mt-16 transition-colors duration-300 ${
        alt ? 'bg-[var(--bg-alt)]' : 'bg-[var(--bg-page)]'
      } ${className}`}
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:pr-16 py-16 sm:py-24">
        {children}
      </div>
    </section>
  );
}
