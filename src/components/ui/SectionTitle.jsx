export default function SectionTitle({ number, label, title, subtitle }) {
  const chapterNum = String(number).padStart(2, '0');

  return (
    <div className="mb-10 sm:mb-12 max-w-3xl">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-card)]/90 border border-[var(--border-line)] font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-main)] mb-3.5 shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        <span>
          Part {chapterNum}
          {label ? ` · ${label}` : ''}
        </span>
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
