import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

export default function SectionTitle({ number, label, title, subtitle }) {
  const chapterNum = String(number).padStart(2, '0');
  const shouldReduceMotion = useReducedMotion();
  const { ref, isInView } = useInView({ threshold: 0, rootMargin: '80px 0px' });

  return (
    <div ref={ref} className={`mb-10 sm:mb-12 max-w-4xl ${isInView && !shouldReduceMotion ? 'is-inview' : ''}`}>
      <div className="flex items-center gap-4 sm:gap-5 mb-4 sm:mb-5">
        {/* Kinetic Liquid Sculpted Chapter Numeral (only animates while in view) */}
        <motion.div
          animate={shouldReduceMotion || !isInView ? { y: 0 } : { y: [0, -4, 0] }}
          transition={shouldReduceMotion || !isInView ? undefined : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: -2 }}
          className="relative inline-flex items-center justify-center shrink-0 select-none cursor-default"
        >
          <span
            aria-hidden="true"
            className="liquid-numeral-aura pointer-events-none absolute -inset-3 rounded-full"
          />
          <span
            aria-hidden="true"
            className="font-['Space_Grotesk'] font-black text-5xl sm:text-6xl lg:text-[4.25rem] leading-none tracking-tighter translate-x-[3px] translate-y-[4px] opacity-20 text-[var(--text-main)]"
          >
            {chapterNum}
          </span>
          <span className="liquid-numeral-fill absolute inset-0 font-['Space_Grotesk'] font-black text-5xl sm:text-6xl lg:text-[4.25rem] leading-none tracking-tighter drop-shadow-[0_6px_16px_color-mix(in_srgb,var(--accent)_30%,transparent)]">
            {chapterNum}
          </span>
        </motion.div>

        {/* Kinetic Liquid Accent Rail + Topic Label */}
        {label && (
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-2 h-2 rounded-full bg-[var(--accent)] shrink-0 ${
                  isInView && !shouldReduceMotion ? 'animate-pulse' : ''
                }`}
              />
              <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--text-main)] opacity-85 truncate">
                {label}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="h-[2px] w-24 sm:w-36 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, var(--accent) 0%, color-mix(in srgb, var(--accent) 25%, transparent) 65%, transparent 100%)',
              }}
            />
          </div>
        )}
      </div>

      <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-[var(--text-main)] leading-[1.12] tracking-tight mb-3">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
