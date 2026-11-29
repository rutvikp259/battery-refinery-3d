import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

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

  useEffect(() => {
    if (trappedCount === 0 && mode === 'charge') {
      // keep smooth motion without snapping
    }
  }, [trappedCount, mode]);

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
        // Stuck near anode/SEI surface
        const stuckX = 1.48 - (i % 3) * 0.08;
        ionX.current[i] += (stuckX - ionX.current[i]) * Math.min(1, delta * 5);
        mesh.position.set(ionX.current[i], bp.y, bp.z);
        mesh.material.color.set('#EF4444');
      } else {
        const destX =
          targetSide === 'anode'
            ? 1.5 + (i % 3) * 0.12
            : -1.55 + (i % 3) * 0.12;

        const dist = destX - ionX.current[i];
        // Last 20% slows down looking for empty chairs
        const slowFactor = targetSide === 'anode' && Math.abs(dist) < 0.75 && i % 5 === 4 ? 0.32 : 1;
        const step = Math.sign(dist) * Math.min(Math.abs(dist), delta * baseSpeed * slowFactor);
        ionX.current[i] += step;

        const wobble = mode === 'fast' && !solidState ? Math.sin(t * 9 + i) * 0.07 : Math.sin(t * 2.5 + i) * 0.02;
        mesh.position.set(ionX.current[i], bp.y + wobble, bp.z);
        mesh.material.color.set(mode === 'fast' && !solidState ? '#F59E0B' : '#B9F12F');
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
    <group rotation={[0.16, -0.22, 0]}>
      {/* Cathode Plate (Left) */}
      <mesh position={[-1.85, 0, 0]}>
        <boxGeometry args={[0.28, 2.0, 1.95]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Electrolyte Lake OR Solid-State Bridge (Center) */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[3.2, solidState ? 1.72 : 1.65, 1.88]} />
        <meshStandardMaterial
          color={solidState ? '#10B981' : '#0EA5E9'}
          transparent
          opacity={solidState ? 0.24 : 0.16}
          roughness={solidState ? 0.45 : 0.15}
        />
      </mesh>

      {/* Solid-State Straight Fast Lanes */}
      {solidState &&
        [-0.6, -0.2, 0.2, 0.6].map((yPos, idx) => (
          <mesh key={idx} position={[0, yPos, 0]}>
            <boxGeometry args={[3.15, 0.02, 1.75]} />
            <meshStandardMaterial color="#B9F12F" transparent opacity={0.3} />
          </mesh>
        ))}

      {/* Plastic Separator Sheet in Center */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.04, 1.98, 1.92]} />
        <meshStandardMaterial color="#F8FAFC" transparent opacity={0.32} roughness={0.6} />
      </mesh>

      {/* Anode Plate (Right) */}
      <mesh position={[1.85, 0, 0]}>
        <boxGeometry args={[0.28, 2.0, 1.95]} />
        <meshStandardMaterial color="#D97706" metalness={0.65} roughness={0.32} />
      </mesh>

      {/* Dendrite Spikes in Fast-Charge Liquid Mode */}
      {showDendrites &&
        [-0.55, 0.05, 0.55].map((yPos, i) => (
          <mesh key={i} position={[1.52, yPos, (i - 1) * 0.45]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.09, 0.45, 8]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.4} />
          </mesh>
        ))}

      {/* 30 Animated Lithium-Ion Spheres */}
      {BASE_POSITIONS.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            ionRefs.current[idx] = el;
          }}
          position={[-1.5, BASE_POSITIONS[idx].y, BASE_POSITIONS[idx].z]}
        >
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial color="#B9F12F" roughness={0.25} metalness={0.2} />
        </mesh>
      ))}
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
      camera={{ position: [0.2, 1.25, 4.7], fov: 44 }}
      fallbackLabel="Loading 3D ion lake simulation..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#BAE6FD" />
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
