import { useState } from 'react';
import SectionWrapper from '../layout/SectionWrapper';
import SectionTitle from '../ui/SectionTitle';
import MaterialCrystal3D from '../three/MaterialCrystal3D';
import { chapters } from '../../data/chapters';
import { products } from '../../data/products';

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
        label="Final Output"
        title="5 Pure Materials Ready for New Batteries"
        subtitle="After precipitation and filtering, each separated liquid becomes a clean powder or crystal — plus electric plates can turn Cobalt straight into solid metal."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive 3D Specimen Viewer */}
        <div className="lg:col-span-5 deep-card ambient-stage-glow overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 px-4 py-3 border-b border-[var(--border-deep)] flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-on-deep)]">
              3D Specimen: {active.name}
            </span>
            <span className="font-mono text-xs text-[var(--accent)]">{active.formula}</span>
          </div>

          <div className="relative z-10 h-[250px] sm:h-[280px]">
            <MaterialCrystal3D
              color={active.id === 'lithium-carbonate' ? '#F8FAFC' : active.color}
              isPowder={isPowder}
            />
          </div>

          <div className="relative z-10 p-5 border-t border-[var(--border-deep)] space-y-2">
            <div className="text-xs font-semibold text-[var(--accent)]">
              Used For: {active.use}
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-on-deep-muted)] leading-relaxed">
              {active.description}
            </p>
          </div>
        </div>

        {/* Right: 5 Selectable Material Cards + Electro-winning Note */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {materials.map((mat, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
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
                      ? 'border-[var(--border-deep)] text-[var(--accent)]'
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
