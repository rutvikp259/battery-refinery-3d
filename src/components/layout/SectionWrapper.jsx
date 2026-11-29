import { useEffect } from 'react';
import { useApp } from '../../hooks/useApp';
import { useInView } from '../../hooks/useInView';

export default function SectionWrapper({ id, children, className = '', alt = false }) {
  const { setCurrentSection } = useApp();
  const { ref, isInView } = useInView({
    threshold: 0,
    rootMargin: '-35% 0px -45% 0px',
  });

  useEffect(() => {
    if (isInView && id) {
      setCurrentSection(id);
    }
  }, [isInView, id, setCurrentSection]);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative border-t border-[var(--border-line)] scroll-mt-16 transition-colors duration-300 ${
        alt ? 'bg-[var(--bg-alt)]' : 'bg-[var(--bg-page)]'
      } ${className}`}
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:pr-16 py-14 sm:py-20">
        {children}
      </div>
    </section>
  );
}
