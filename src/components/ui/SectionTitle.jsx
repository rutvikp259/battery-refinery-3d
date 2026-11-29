export default function SectionTitle({ number, label, title, subtitle }) {
  const chapterNum = String(number).padStart(2, '0');

  return (
    <div className="mb-10 sm:mb-12 max-w-3xl">
      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
        Part {chapterNum}{label ? ` · ${label}` : ''}
      </div>

      <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-[var(--text-main)] leading-[1.15] mb-3">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
