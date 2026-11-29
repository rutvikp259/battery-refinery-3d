export default function InfoCard({ tag, title, description, accent = '#E89B3C', children }) {
  return (
    <div className="tech-panel p-5 sm:p-6 flex flex-col justify-between hover:border-[#323844] transition-colors">
      <div>
        {tag && (
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5" style={{ backgroundColor: accent }} />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#646D7A]">
              {tag}
            </span>
          </div>
        )}
        <h3 className="text-base sm:text-lg font-bold text-[#F2F4F7] mb-2">{title}</h3>
        <p className="text-sm text-[#9AA3B2] leading-relaxed">{description}</p>
      </div>
      {children && <div className="mt-4 pt-4 border-t border-[#242830]">{children}</div>}
    </div>
  );
}
