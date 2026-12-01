import { useState } from 'react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import MaterialCrystal3D from '../three/MaterialCrystal3D';
import GlassStageFrame from '../ui/GlassStageFrame';
import { chapters } from '../../data/chapters';
import { products } from '../../data/products';
import { wakeSection3D } from '../../utils/scrollActivity';

const chapter = chapters[6];

export default function MaterialRecovery() {
  const materials = products.recoveredMaterials || [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = materials[selectedIdx] || materials[0];
  const isPowder = active?.id === 'graphite' || active?.id === 'lithium-carbonate';

  return (
    <SectionWrapper id="material-recovery" alt={true}>
      <SectionTitle
        number={chapter.number}
        label="Final Outputs"
        title="5 Pure Materials for Brand-New Batteries"
        subtitle="Crystals and powders recovered from old cells go straight back into new batteries — cutting down fresh mining."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Pure Interactive 3D Specimen Viewer */}
        <GlassStageFrame className="lg:col-span-5 stage-glass overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 h-[280px] sm:h-[320px]">
            <MaterialCrystal3D
              color={active.id === 'lithium-carbonate' ? '#E6ECF2' : active.color}
              isPowder={isPowder}
            />
          </div>

          <div className="relative z-10 p-5 border-t border-[var(--border-line)] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-deep)] text-[var(--accent-on-deep)] text-xs font-semibold">
                {active.name} · {active.use}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">{active.formula}</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              {active.description}
            </p>
          </div>
        </GlassStageFrame>

        {/* Right: 5 Selectable Material Cards + Electro-winning Note */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {materials.map((mat, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={(e) => {
                  wakeSection3D(e.currentTarget);
                  setSelectedIdx(idx);
                }}
                aria-pressed={isSelected}
                className={`tactile-btn p-4 rounded-2xl border text-left cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[var(--bg-deep)] text-[var(--text-on-deep)] border-[var(--bg-deep)] shadow-md'
                    : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--text-muted)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs opacity-75">{mat.formula}</span>
                    <span
                      className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: mat.color }}
                    />
                  </div>
                  <h3 className="text-base font-bold">{mat.name}</h3>
                  <p
                    className={`text-xs mt-1 ${
                      isSelected ? 'text-[var(--text-on-deep-muted)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {mat.appearance}
                  </p>
                </div>
                <div
                  className={`mt-3 pt-2 border-t text-[11px] font-medium ${
                    isSelected
                      ? 'border-[var(--border-deep)] text-[var(--accent-on-deep)]'
                      : 'border-[var(--border-line)] text-[var(--text-muted)]'
                  }`}
                >
                  Tap to view in 3D →
                </div>
              </button>
            );
          })}

          {/* Electro-winning Note */}
          <div className="clean-card p-4 flex flex-col justify-between">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[11px] font-semibold text-[var(--text-main)]">
                Salts &amp; Pure Metal
              </span>
              <h3 className="text-base font-bold text-[var(--text-main)] mt-2 mb-1">
                Electro-Winning Plates
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Alongside powder salts (Cobalt Sulfate, Lithium Carbonate), passing electric current
                across metal plates extracts solid pure Cobalt metal directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
