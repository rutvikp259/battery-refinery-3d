export default function ProcessStep({ step, name, description, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`tactile-btn w-full flex items-start gap-4 p-4 rounded-2xl border text-left cursor-pointer ${
        isActive
          ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-md'
          : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center font-mono text-xs font-bold ${
          isActive
            ? 'bg-[var(--accent)] text-[var(--accent-text)]'
            : 'bg-[var(--bg-alt)] text-[var(--text-main)]'
        }`}
      >
        {String(step).padStart(2, '0')}
      </div>

      <div className="min-w-0">
        <h3 className="text-sm sm:text-base font-bold">{name}</h3>
        {description && (
          <p
            className={`mt-1 text-xs sm:text-sm leading-relaxed ${
              isActive ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </button>
  );
}
