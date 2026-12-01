import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useApp } from '../../hooks/useApp';
import { useInView } from '../../hooks/useInView';

export default function SectionWrapper({ id, children, className = '', alt = false }) {
  const { setCurrentSection } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const { ref: viewRef, isInView } = useInView({
    threshold: 0,
    rootMargin: '-35% 0px -45% 0px',
  });

  const setRefs = (node) => {
    containerRef.current = node;
    viewRef.current = node;
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    mass: 0.2,
  });

  // Smooth, low-overhead scroll elevation without pinning permanent GPU layers (opacity stays 1)
  const depthY = useTransform(smoothProgress, [0, 0.25, 0.85, 1], [10, 0, 0, -6]);
  const depthScale = useTransform(smoothProgress, [0, 0.22, 0.85, 1], [0.994, 1, 1, 0.996]);

  useEffect(() => {
    if (isInView && id) {
      setCurrentSection(id);
    }
  }, [isInView, id, setCurrentSection]);

  return (
    <section
      id={id}
      ref={setRefs}
      className={`relative border-t border-[var(--border-line)] scroll-mt-16 transition-colors duration-300 ${
        alt ? 'bg-[var(--bg-alt)]' : 'bg-[var(--bg-page)]'
      } ${className}`}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { y: depthY, scale: depthScale }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:pr-16 py-16 sm:py-24"
      >
        {children}
      </motion.div>
    </section>
  );
}
