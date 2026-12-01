import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const SCALE_CONFIG = {
  pilot: { bayCount: 1, speed: 0.45, coreColor: '#3B82F6' },
  commercial: { bayCount: 2, speed: 0.72, coreColor: '#E57E38' },
  mega: { bayCount: 4, speed: 1.05, coreColor: '#22C55E' },
};

const ORB_OFFSETS = [0, 0.25, 0.5, 0.75];

function ClosedLoopSystem({ scaleMode }) {
  const rotorRef = useRef(null);
  const orbRefs = useRef([]);
  const reducedMotion = usePrefersReducedMotion();
  const cfg = SCALE_CONFIG[scaleMode] || SCALE_CONFIG.commercial;

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (rotorRef.current) {
      rotorRef.current.rotation.y += delta * 0.16;
    }

    ORB_OFFSETS.forEach((offset, idx) => {
      const orb = orbRefs.current[idx];
      if (!orb) return;
      const angle = (t * cfg.speed + offset * Math.PI * 2) % (Math.PI * 2);
      orb.position.set(
        Math.cos(angle) * 1.75,
        0.54 + Math.sin(angle * 2) * 0.05,
        Math.sin(angle) * 1.75
      );
    });
  });

  return (
    <group position={[0, -0.14, 0]}>
      {/* Stepped Brushed Titanium Circular Plinth */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[2.46, 2.58, 0.14, 48]} />
        <meshPhysicalMaterial color="#181C24" metalness={0.86} roughness={0.28} clearcoat={0.45} />
      </mesh>
      <mesh position={[0, -0.17, 0]}>
        <cylinderGeometry args={[1.15, 1.25, 0.06, 40]} />
        <meshPhysicalMaterial color="#334155" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Luminous Closed-Loop Track Ring */}
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.055, 18, 64]} />
        <meshPhysicalMaterial
          color={cfg.coreColor}
          emissive={cfg.coreColor}
          emissiveIntensity={0.55}
          metalness={0.75}
          roughness={0.18}
          clearcoat={0.8}
        />
      </mesh>

      {/* Central Self-Built Modular Refinery Core (scales dynamically) */}
      <group ref={rotorRef} position={[0, 0.12, 0]}>
        {Array.from({ length: cfg.bayCount }).map((_, idx) => {
          const angle = (idx / cfg.bayCount) * Math.PI * 2;
          const radius = cfg.bayCount === 1 ? 0 : 0.48;
          const px = Math.cos(angle) * radius;
          const pz = Math.sin(angle) * radius;
          return (
            <group key={idx} position={[px, 0, pz]}>
              <mesh position={[-0.12, 0.14, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.48, 22]} />
                <meshPhysicalMaterial
                  color="#0284C7"
                  metalness={0.55}
                  roughness={0.18}
                  clearcoat={0.9}
                />
              </mesh>
              <mesh position={[0.12, 0.1, 0]}>
                <cylinderGeometry args={[0.12, 0.12, 0.4, 22]} />
                <meshPhysicalMaterial
                  color={cfg.coreColor}
                  emissive={cfg.coreColor}
                  emissiveIntensity={0.35}
                  metalness={0.72}
                  roughness={0.2}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Station 1 (Front): Spent EV / Device Packs */}
      <group position={[0, 0.1, 1.75]}>
        <RoundedBox args={[0.26, 0.34, 0.24]} radius={0.03} smoothness={3} position={[-0.16, 0.04, 0]}>
          <meshPhysicalMaterial color="#EF4444" metalness={0.65} roughness={0.24} clearcoat={0.7} />
        </RoundedBox>
        <RoundedBox args={[0.26, 0.42, 0.24]} radius={0.03} smoothness={3} position={[0.16, 0.08, 0]}>
          <meshPhysicalMaterial color="#E57E38" metalness={0.7} roughness={0.22} clearcoat={0.7} />
        </RoundedBox>
      </group>

      {/* Station 2 (Right): Mechanical Shredder Drum & Black Mass */}
      <group position={[1.75, 0.12, 0]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.24, 0.42, 26]} />
          <meshPhysicalMaterial color="#475569" metalness={0.9} roughness={0.2} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.08, 22]} />
          <meshStandardMaterial color="#18181B" roughness={0.85} />
        </mesh>
      </group>

      {/* Station 3 (Back): Glass Hydrometallurgical Extraction Triad + Flange Manifold */}
      <group position={[0, 0.14, -1.75]}>
        <RoundedBox args={[0.66, 0.05, 0.24]} radius={0.015} smoothness={2} position={[0, -0.2, 0]}>
          <meshPhysicalMaterial color="#334155" metalness={0.88} roughness={0.22} />
        </RoundedBox>
        <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.5, 12]} />
          <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.14} />
        </mesh>
        {[-0.22, 0, 0.22].map((ox, i) => (
          <group key={i} position={[ox, 0.04, 0]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.09, 0.46, 20]} />
              <meshPhysicalMaterial
                color="#38BDF8"
                metalness={0.25}
                roughness={0.1}
                clearcoat={1}
                ior={1.48}
                transparent
                opacity={0.78}
              />
            </mesh>
            <mesh position={[0, 0.24, 0]}>
              <cylinderGeometry args={[0.098, 0.098, 0.04, 20]} />
              <meshPhysicalMaterial color="#94A3B8" metalness={0.92} roughness={0.18} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Station 4 (Left): Recovered Faceted Metal Salts & Mirror 4680 Cell */}
      <group position={[-1.75, 0.12, 0]}>
        <mesh position={[-0.14, 0, 0.12]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshPhysicalMaterial
            color="#3B82F6"
            emissive="#2563EB"
            emissiveIntensity={0.45}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>
        <group position={[0.14, 0.04, -0.1]}>
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.48, 28]} />
            <meshPhysicalMaterial
              color="#CBD5E1"
              metalness={0.95}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0.255, 0]}>
            <cylinderGeometry args={[0.055, 0.065, 0.03, 20]} />
            <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.1} />
          </mesh>
        </group>
        <mesh position={[0.02, 0.08, 0.18]}>
          <cylinderGeometry args={[0.08, 0.08, 0.34, 22]} />
          <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.1} clearcoat={1} />
        </mesh>
      </group>

      {/* Circulating Energy & Material Orbs */}
      {ORB_OFFSETS.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            orbRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial color="#E57E38" emissive="#E57E38" emissiveIntensity={1.1} />
        </mesh>
      ))}

      <ContactShadows
        key={scaleMode}
        position={[0, -0.36, 0]}
        opacity={0.46}
        scale={6.4}
        blur={2.2}
        far={2.6}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function CircularLoop3D({ scaleMode = 'commercial' }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 2.35, 4.3], fov: 40 }}
      fallbackLabel="Loading 3D closed-loop refinery scale..."
    >
      <StudioLighting3D sparkleCount={14} sparkleColor="#E57E38" sparkleScale={[5.4, 2.4, 5.4]} />
      <ClosedLoopSystem scaleMode={scaleMode} />
      <OrbitControls
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.8}
        maxDistance={7.5}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
