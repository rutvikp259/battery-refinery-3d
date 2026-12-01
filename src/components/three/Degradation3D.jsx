import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';

const ION_COUNT = 30;
const BASE_POSITIONS = Array.from({ length: ION_COUNT }, (_, i) => ({
  row: Math.floor(i / 6),
  col: i % 6,
  y: -0.75 + Math.floor(i / 6) * 0.38,
  z: -0.75 + (i % 6) * 0.3,
}));

function IonLakeSimulation({ mode, solidState, trappedCount, onSocChange }) {
  const ionRefs = useRef([]);
  const ionX = useRef(Array.from({ length: ION_COUNT }, (_, i) => -1.55 + (i % 3) * 0.14));
  const lastReportedSoc = useRef(20);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetSide = mode === 'discharge' ? 'cathode' : 'anode';
    const baseSpeed = (mode === 'fast' ? 2.4 : 1.05) * (solidState ? 1.4 : 1.0);
    let anodeCount = 0;

    for (let i = 0; i < ION_COUNT; i++) {
      const mesh = ionRefs.current[i];
      if (!mesh) continue;

      const isTrapped = i < trappedCount;
      const bp = BASE_POSITIONS[i];

      if (isTrapped) {
        const stuckX = 1.48 - (i % 3) * 0.08;
        ionX.current[i] += (stuckX - ionX.current[i]) * Math.min(1, delta * 5);
        mesh.position.set(ionX.current[i], bp.y, bp.z);
        mesh.material.color.set('#EF4444');
        mesh.material.emissive.set('#DC2626');
      } else {
        const destX =
          targetSide === 'anode' ? 1.5 + (i % 3) * 0.12 : -1.55 + (i % 3) * 0.12;

        const dist = destX - ionX.current[i];
        const slowFactor =
          targetSide === 'anode' && Math.abs(dist) < 0.75 && i % 5 === 4 ? 0.32 : 1;
        const step = Math.sign(dist) * Math.min(Math.abs(dist), delta * baseSpeed * slowFactor);
        ionX.current[i] += step;

        const wobble =
          mode === 'fast' && !solidState
            ? Math.sin(t * 9 + i) * 0.07
            : Math.sin(t * 2.5 + i) * 0.02;
        mesh.position.set(ionX.current[i], bp.y + wobble, bp.z);
        const col = mode === 'fast' && !solidState ? '#E57E38' : '#34D399';
        mesh.material.color.set(col);
        mesh.material.emissive.set(col);
      }

      if (ionX.current[i] > 0) anodeCount += 1;
    }

    const nextSoc = Math.round((anodeCount / ION_COUNT) * 100);
    if (lastReportedSoc.current !== nextSoc) {
      lastReportedSoc.current = nextSoc;
      onSocChange(nextSoc);
    }
  });

  const showDendrites = mode === 'fast' && !solidState;

  return (
    <group position={[0, -0.05, 0]} scale={0.94}>
      <Float speed={1.1} rotationIntensity={0.03} floatIntensity={0.09}>
        <group rotation={[0.16, -0.22, 0]}>
          {/* Cathode Assembly (Left): Mirror Aluminium Collector + Active Coating */}
          <RoundedBox args={[0.08, 2.02, 1.96]} radius={0.02} smoothness={3} position={[-1.98, 0, 0]}>
            <meshPhysicalMaterial color="#F1F5F9" metalness={0.96} roughness={0.12} clearcoat={0.9} />
          </RoundedBox>
          <RoundedBox args={[0.24, 1.96, 1.9]} radius={0.025} smoothness={3} position={[-1.82, 0, 0]}>
            <meshPhysicalMaterial color="#1D4ED8" metalness={0.52} roughness={0.34} clearcoat={0.4} />
          </RoundedBox>

          {/* Liquid-Glass Electrolyte Vessel OR Solid Ceramic Core */}
          <RoundedBox
            args={[3.22, solidState ? 1.78 : 1.68, 1.88]}
            radius={0.05}
            smoothness={4}
            position={[0, -0.1, 0]}
          >
            <meshPhysicalMaterial
              color={solidState ? '#10B981' : '#38BDF8'}
              roughness={solidState ? 0.28 : 0.06}
              metalness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.05}
              ior={1.48}
              transparent
              opacity={solidState ? 0.22 : 0.14}
            />
          </RoundedBox>

          {/* Solid-State Straight Ceramic Ion Highways */}
          {solidState &&
            [-0.6, -0.2, 0.2, 0.6].map((yPos, idx) => (
              <RoundedBox
                key={idx}
                args={[3.15, 0.026, 1.72]}
                radius={0.01}
                smoothness={2}
                position={[0, yPos, 0]}
              >
                <meshStandardMaterial
                  color="#34D399"
                  emissive="#10B981"
                  emissiveIntensity={0.45}
                  transparent
                  opacity={0.4}
                />
              </RoundedBox>
            ))}

          {/* Microporous Ceramic-Coated Separator Sheet */}
          <RoundedBox args={[0.045, 1.98, 1.9]} radius={0.01} smoothness={2} position={[0, 0, 0]}>
            <meshPhysicalMaterial
              color="#E2E8F0"
              roughness={0.32}
              clearcoat={0.5}
              transparent
              opacity={0.42}
            />
          </RoundedBox>

          {/* Anode Assembly (Right): Graphite Active Face + Burnished Copper Collector */}
          <RoundedBox args={[0.24, 1.96, 1.9]} radius={0.025} smoothness={3} position={[1.82, 0, 0]}>
            <meshPhysicalMaterial color="#1E2028" metalness={0.38} roughness={0.62} />
          </RoundedBox>
          <RoundedBox args={[0.08, 2.02, 1.96]} radius={0.02} smoothness={3} position={[1.98, 0, 0]}>
            <meshPhysicalMaterial color="#D97A3E" metalness={0.95} roughness={0.18} clearcoat={0.75} />
          </RoundedBox>

          {/* Metallic Lithium Dendrite Needles during Fast Liquid Charging */}
          {showDendrites &&
            [-0.55, 0.05, 0.55].map((yPos, i) => (
              <group key={i} position={[1.52, yPos, (i - 1) * 0.45]}>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <coneGeometry args={[0.075, 0.44, 10]} />
                  <meshPhysicalMaterial
                    color="#EF4444"
                    emissive="#EF4444"
                    emissiveIntensity={0.65}
                    metalness={0.7}
                    roughness={0.2}
                  />
                </mesh>
                <mesh position={[0.08, 0.1, 0.04]} rotation={[0.3, 0, Math.PI / 2.6]}>
                  <coneGeometry args={[0.04, 0.24, 8]} />
                  <meshStandardMaterial color="#FCA5A5" emissive="#EF4444" emissiveIntensity={0.5} />
                </mesh>
              </group>
            ))}

          {/* 30 Luminous Lithium-Ion Spheres */}
          {BASE_POSITIONS.map((_, idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                ionRefs.current[idx] = el;
              }}
              position={[-1.5, BASE_POSITIONS[idx].y, BASE_POSITIONS[idx].z]}
            >
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color="#34D399"
                emissive="#10B981"
                emissiveIntensity={0.65}
                roughness={0.2}
                metalness={0.35}
              />
            </mesh>
          ))}
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.42}
        scale={5.8}
        blur={2.4}
        far={2.8}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function Degradation3D({
  mode = 'charge',
  solidState = false,
  trappedCount = 0,
  onSocChange = () => {},
}) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 1.15, 5.15], fov: 41 }}
      fallbackLabel="Loading 3D ion lake simulation..."
    >
      <StudioLighting3D sparkleCount={12} sparkleColor="#E57E38" sparkleScale={[4.6, 2.8, 3.2]} />
      <IonLakeSimulation
        mode={mode}
        solidState={solidState}
        trappedCount={trappedCount}
        onSocChange={onSocChange}
      />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
