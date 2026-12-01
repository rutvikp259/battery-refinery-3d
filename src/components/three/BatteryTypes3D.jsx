import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

function PouchCellModel() {
  return (
    <group rotation={[0.24, -0.35, 0.06]}>
      {/* Crimped pouch edge heat-seal flange */}
      <RoundedBox args={[2.18, 2.7, 0.055]} radius={0.03} smoothness={4}>
        <meshPhysicalMaterial
          color="#94A3B8"
          metalness={0.85}
          roughness={0.28}
          clearcoat={0.5}
        />
      </RoundedBox>

      {/* Aluminium-laminate contoured pouch body */}
      <RoundedBox args={[2.0, 2.52, 0.24]} radius={0.075} smoothness={4}>
        <meshPhysicalMaterial
          color="#CBD5E1"
          metalness={0.9}
          roughness={0.2}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
        />
      </RoundedBox>

      {/* Top polymer insulator collar */}
      <RoundedBox args={[1.9, 0.14, 0.1]} radius={0.02} smoothness={3} position={[0, 1.32, 0]}>
        <meshStandardMaterial color="#18181B" roughness={0.6} metalness={0.15} />
      </RoundedBox>

      {/* Positive Aluminium Tab + laser weld strip */}
      <RoundedBox args={[0.34, 0.36, 0.04]} radius={0.014} smoothness={3} position={[-0.48, 1.5, 0]}>
        <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.12} clearcoat={0.9} />
      </RoundedBox>

      {/* Negative Burnished Copper Tab */}
      <RoundedBox args={[0.34, 0.36, 0.04]} radius={0.014} smoothness={3} position={[0.48, 1.5, 0]}>
        <meshPhysicalMaterial color="#D97A3E" metalness={0.95} roughness={0.18} clearcoat={0.75} />
      </RoundedBox>

      {/* Dark anodized cell badge & glowing copper status strip */}
      <RoundedBox args={[1.42, 0.78, 0.025]} radius={0.02} smoothness={3} position={[0, -0.08, 0.125]}>
        <meshPhysicalMaterial color="#0F172A" metalness={0.45} roughness={0.35} clearcoat={0.6} />
      </RoundedBox>
      <RoundedBox args={[1.12, 0.11, 0.016]} radius={0.01} smoothness={2} position={[0, -0.08, 0.142]}>
        <meshStandardMaterial color="#E57E38" emissive="#E57E38" emissiveIntensity={0.6} roughness={0.25} />
      </RoundedBox>
    </group>
  );
}

function CylindricalPackModel() {
  const offsets = [
    [-0.58, -0.35],
    [0, -0.35],
    [0.58, -0.35],
    [-0.29, 0.25],
    [0.29, 0.25],
  ];

  return (
    <group rotation={[0.24, -0.45, 0]}>
      {/* Molded thermal carrier tray */}
      <RoundedBox args={[2.06, 0.16, 1.24]} radius={0.04} smoothness={4} position={[0, -0.82, -0.05]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.4} roughness={0.45} clearcoat={0.3} />
      </RoundedBox>

      {/* 18650 Stainless Steel Cells with crimped top shoulder & chrome cap */}
      {offsets.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.24, 1.54, 32]} />
            <meshPhysicalMaterial
              color="#3B82F6"
              metalness={0.78}
              roughness={0.22}
              clearcoat={0.85}
              clearcoatRoughness={0.1}
            />
          </mesh>
          {/* Top crimp seal collar */}
          <mesh position={[0, 0.76, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.225, 0.022, 12, 28]} />
            <meshPhysicalMaterial color="#E57E38" metalness={0.75} roughness={0.22} />
          </mesh>
          {/* Mirror chrome positive button */}
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.1, 0.125, 0.075, 24]} />
            <meshPhysicalMaterial color="#F8FAFC" metalness={0.98} roughness={0.09} clearcoat={1} />
          </mesh>
        </group>
      ))}

      {/* Molded Polymer Cell Holder Frame + Staggered Spot-Welded Nickel Strips */}
      <RoundedBox args={[1.64, 0.05, 0.92]} radius={0.02} smoothness={3} position={[0, 0.69, -0.05]}>
        <meshStandardMaterial color="#181C24" roughness={0.55} metalness={0.18} />
      </RoundedBox>
      <RoundedBox args={[1.38, 0.032, 0.16]} radius={0.01} smoothness={2} position={[0, 0.86, -0.35]}>
        <meshPhysicalMaterial color="#E2E8F0" metalness={0.95} roughness={0.14} clearcoat={0.8} />
      </RoundedBox>
      <RoundedBox args={[0.8, 0.032, 0.16]} radius={0.01} smoothness={2} position={[0, 0.86, 0.25]}>
        <meshPhysicalMaterial color="#E2E8F0" metalness={0.95} roughness={0.14} clearcoat={0.8} />
      </RoundedBox>
    </group>
  );
}

function TwoWheelerModuleModel() {
  const cols = [-0.66, -0.22, 0.22, 0.66];
  const rows = [-0.35, 0.1, 0.55];

  return (
    <group rotation={[0.26, -0.4, 0]}>
      {/* Ribbed Die-Cast Aluminium Lower Tray */}
      <RoundedBox args={[2.16, 0.18, 1.6]} radius={0.04} smoothness={4} position={[0, -0.76, 0.1]}>
        <meshPhysicalMaterial color="#334155" metalness={0.85} roughness={0.26} clearcoat={0.5} />
      </RoundedBox>

      {/* 4x3 Cylindrical Matrix */}
      {cols.map((x, ci) =>
        rows.map((z, ri) => (
          <group key={`${ci}-${ri}`} position={[x, -0.02, z]}>
            <mesh>
              <cylinderGeometry args={[0.17, 0.17, 1.32, 24]} />
              <meshPhysicalMaterial
                color="#0EA5E9"
                metalness={0.72}
                roughness={0.24}
                clearcoat={0.8}
              />
            </mesh>
            <mesh position={[0, 0.67, 0]}>
              <cylinderGeometry args={[0.08, 0.1, 0.04, 18]} />
              <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.1} />
            </mesh>
          </group>
        ))
      )}

      {/* Dielectric Cell Spacer Matrix + Parallel Spot-Welded Copper Ribbon Bars */}
      <RoundedBox args={[1.88, 0.05, 1.28]} radius={0.02} smoothness={3} position={[0, 0.59, 0.1]}>
        <meshStandardMaterial color="#181C24" roughness={0.55} metalness={0.15} />
      </RoundedBox>
      {rows.map((rz, idx) => (
        <RoundedBox key={idx} args={[1.56, 0.028, 0.12]} radius={0.008} smoothness={2} position={[0, 0.685, rz]}>
          <meshPhysicalMaterial color="#E57E38" metalness={0.92} roughness={0.2} clearcoat={0.7} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.42, 0.09, 0.3]} radius={0.015} smoothness={2} position={[0.72, 0.74, 0.52]}>
        <meshStandardMaterial color="#18181B" roughness={0.5} />
      </RoundedBox>
    </group>
  );
}

function PrismaticEVModel() {
  const cellPositions = [-0.72, -0.24, 0.24, 0.72];

  return (
    <group rotation={[0.24, -0.48, 0]}>
      {/* Titanium End Compression Plates */}
      <RoundedBox args={[0.11, 1.58, 1.54]} radius={0.03} smoothness={4} position={[-1.02, 0, 0]}>
        <meshPhysicalMaterial color="#1E293B" metalness={0.88} roughness={0.25} clearcoat={0.5} />
      </RoundedBox>
      <RoundedBox args={[0.11, 1.58, 1.54]} radius={0.03} smoothness={4} position={[1.02, 0, 0]}>
        <meshPhysicalMaterial color="#1E293B" metalness={0.88} roughness={0.25} clearcoat={0.5} />
      </RoundedBox>

      {/* Front & Rear Tie Compression Rails */}
      {[-0.64, 0.64].map((yPos, i) =>
        [-0.76, 0.76].map((zRail, zi) => (
          <RoundedBox key={`${i}-${zi}`} args={[2.12, 0.055, 0.06]} radius={0.015} smoothness={2} position={[0, yPos, zRail]}>
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.16} />
          </RoundedBox>
        ))
      )}

      {/* Rigid Brushed Aluminium Prismatic Cans */}
      {cellPositions.map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <RoundedBox args={[0.42, 1.48, 1.38]} radius={0.035} smoothness={4}>
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.94}
              roughness={0.18}
              clearcoat={0.75}
              clearcoatRoughness={0.12}
            />
          </RoundedBox>
          {/* Safety CID Pressure Relief Burst Disc */}
          <RoundedBox args={[0.12, 0.025, 0.28]} radius={0.01} smoothness={2} position={[0, 0.75, 0]}>
            <meshPhysicalMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
          </RoundedBox>
          {/* Bolted Terminals */}
          <mesh position={[0, 0.8, -0.4]}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 22]} />
            <meshPhysicalMaterial color="#F8FAFC" metalness={0.98} roughness={0.09} />
          </mesh>
          <mesh position={[0, 0.8, 0.4]}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 22]} />
            <meshPhysicalMaterial color="#D97A3E" metalness={0.95} roughness={0.16} />
          </mesh>
        </group>
      ))}

      {/* Heavy Bolted Copper Busbar Bridges */}
      <RoundedBox args={[1.48, 0.055, 0.22]} radius={0.015} smoothness={3} position={[-0.24, 0.885, -0.4]}>
        <meshPhysicalMaterial color="#E57E38" metalness={0.94} roughness={0.18} clearcoat={0.7} />
      </RoundedBox>
      <RoundedBox args={[1.48, 0.055, 0.22]} radius={0.015} smoothness={3} position={[0.24, 0.885, 0.4]}>
        <meshPhysicalMaterial color="#E57E38" metalness={0.94} roughness={0.18} clearcoat={0.7} />
      </RoundedBox>
    </group>
  );
}

function BusBatteryPackModel() {
  const modules = [-0.95, 0, 0.95];

  return (
    <group rotation={[0.24, -0.45, 0]}>
      {/* Structural Steel Skid Chassis */}
      <RoundedBox args={[3.14, 0.22, 1.94]} radius={0.045} smoothness={4} position={[0, -0.62, 0]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.86} roughness={0.28} clearcoat={0.4} />
      </RoundedBox>

      {/* Three Heavy Liquid-Cooled Pack Modules */}
      {modules.map((x, idx) => (
        <group key={idx} position={[x, 0.08, 0]}>
          <RoundedBox args={[0.82, 1.15, 1.58]} radius={0.04} smoothness={4}>
            <meshPhysicalMaterial
              color="#475569"
              metalness={0.88}
              roughness={0.24}
              clearcoat={0.65}
            />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.08, 1.4]} radius={0.02} smoothness={3} position={[0, 0.62, 0]}>
            <meshPhysicalMaterial color="#10B981" metalness={0.55} roughness={0.28} clearcoat={0.5} />
          </RoundedBox>
          {/* Coolant Manifold Couplers */}
          <mesh position={[-0.24, -0.35, 0.83]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.14, 18]} />
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.15} />
          </mesh>
        </group>
      ))}

      {/* Main High-Voltage Copper Busbar Trunk + Vertical Riser Standoffs */}
      <RoundedBox args={[2.44, 0.075, 0.24]} radius={0.02} smoothness={3} position={[0, 0.74, 0.45]}>
        <meshPhysicalMaterial color="#E57E38" metalness={0.94} roughness={0.18} clearcoat={0.75} />
      </RoundedBox>
      {modules.map((mx, idx) => (
        <RoundedBox key={idx} args={[0.16, 0.12, 0.16]} radius={0.015} smoothness={2} position={[mx, 0.68, 0.45]}>
          <meshPhysicalMaterial color="#E57E38" metalness={0.94} roughness={0.18} />
        </RoundedBox>
      ))}
    </group>
  );
}

function CellStage({ activeId }) {
  const groupRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
      groupRef.current.rotation.x = state.pointer.y * 0.08;
    }
  });

  return (
    <group position={[0, -0.05, 0]} scale={0.94}>
      <Float speed={reducedMotion ? 0 : 1.35} rotationIntensity={0.05} floatIntensity={0.12}>
        <group ref={groupRef}>
          {activeId === 'mobile' && <PouchCellModel />}
          {activeId === 'laptop' && <CylindricalPackModel />}
          {activeId === 'two-wheeler' && <TwoWheelerModuleModel />}
          {activeId === 'four-wheeler' && <PrismaticEVModel />}
          {activeId === 'bus' && <BusBatteryPackModel />}
        </group>
      </Float>
      <ContactShadows
        key={activeId}
        position={[0, -1.52, 0]}
        opacity={0.46}
        scale={5.4}
        blur={2.4}
        far={2.8}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function BatteryTypes3D({ activeId = 'mobile' }) {
  return (
    <ViewportCanvas
      camera={{ position: [0.25, 0.9, 4.85], fov: 40 }}
      fallbackLabel="Loading 3D cell format..."
    >
      <StudioLighting3D sparkleCount={14} sparkleColor="#E57E38" sparkleScale={[4.2, 3.2, 4.2]} />
      <CellStage activeId={activeId} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
    </ViewportCanvas>
  );
}
