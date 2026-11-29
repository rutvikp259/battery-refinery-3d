import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

function LayerStack({ selectedId, spread, scratched }) {
  const groupRef = useRef(null);
  const spreadRef = useRef(spread ? 1 : 0);
  const refs = useRef({});

  useFrame((_, delta) => {
    const targetSpread = spread ? 1 : 0;
    spreadRef.current += (targetSpread - spreadRef.current) * Math.min(1, delta * 5.5);
    const s = spreadRef.current;

    const baseZ = {
      casing: -0.9,
      cathode: -0.45,
      separator: 0,
      anode: 0.45,
      electrolyte: 0.9,
    };

    Object.entries(baseZ).forEach(([id, zVal]) => {
      const meshGroup = refs.current[id];
      if (!meshGroup) return;
      const targetZ = zVal * (0.28 + s * 0.95);
      const highlightLift = selectedId === id ? 0.22 : 0;
      meshGroup.position.z += (targetZ - meshGroup.position.z) * Math.min(1, delta * 6);
      meshGroup.position.y += (highlightLift - meshGroup.position.y) * Math.min(1, delta * 6);
    });

    if (groupRef.current) {
      groupRef.current.rotation.y = -0.35 + Math.sin(Date.now() * 0.0005) * 0.14;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.18, -0.35, 0]}>
      {/* 1. Outer Metal Casing */}
      <group
        ref={(el) => {
          refs.current.casing = el;
        }}
      >
        <mesh>
          <boxGeometry args={[2.35, 1.75, 0.08]} />
          <meshStandardMaterial
            color={selectedId === 'casing' ? '#94A3B8' : '#475569'}
            metalness={0.8}
            roughness={0.28}
          />
        </mesh>
      </group>

      {/* 2. Cathode: Aluminium Foil coated BOTH sides + optional scratch reveal */}
      <group
        ref={(el) => {
          refs.current.cathode = el;
        }}
      >
        {/* Inner shiny Aluminium foil core */}
        <mesh>
          <boxGeometry args={[2.1, 1.56, 0.04]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Dark NMC/LCO powder coating (shrinks/splits when scratched) */}
        <mesh position={[scratched ? -0.42 : 0, 0, 0]}>
          <boxGeometry args={[scratched ? 1.15 : 2.04, 1.5, 0.08]} />
          <meshStandardMaterial
            color={selectedId === 'cathode' ? '#1E3A8A' : '#1E293B'}
            roughness={0.78}
            metalness={0.15}
          />
        </mesh>
        {scratched && (
          <mesh position={[0.62, 0, 0]}>
            <boxGeometry args={[0.72, 1.5, 0.08]} />
            <meshStandardMaterial color="#1E3A8A" roughness={0.78} metalness={0.15} />
          </mesh>
        )}
        {/* Top Aluminium Tab */}
        <mesh position={[-0.65, 0.92, 0]}>
          <boxGeometry args={[0.28, 0.3, 0.04]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 3. Microporous Plastic Separator */}
      <group
        ref={(el) => {
          refs.current.separator = el;
        }}
      >
        <mesh>
          <boxGeometry args={[2.18, 1.62, 0.04]} />
          <meshStandardMaterial
            color="#FFFFFF"
            roughness={0.65}
            transparent
            opacity={selectedId === 'separator' ? 0.95 : 0.72}
          />
        </mesh>
      </group>

      {/* 4. Anode: Copper Foil + Graphite Coating */}
      <group
        ref={(el) => {
          refs.current.anode = el;
        }}
      >
        {/* Inner Copper foil */}
        <mesh>
          <boxGeometry args={[2.1, 1.56, 0.04]} />
          <meshStandardMaterial color="#D97706" metalness={0.88} roughness={0.22} />
        </mesh>
        {/* Graphite carbon coating */}
        <mesh>
          <boxGeometry args={[1.92, 1.44, 0.07]} />
          <meshStandardMaterial
            color={selectedId === 'anode' ? '#334155' : '#18181B'}
            roughness={0.82}
          />
        </mesh>
        {/* Top Copper Tab */}
        <mesh position={[0.65, 0.92, 0]}>
          <boxGeometry args={[0.28, 0.3, 0.04]} />
          <meshStandardMaterial color="#D97706" metalness={0.88} roughness={0.22} />
        </mesh>
      </group>

      {/* 5. Liquid Electrolyte Layer */}
      <group
        ref={(el) => {
          refs.current.electrolyte = el;
        }}
      >
        <mesh>
          <boxGeometry args={[2.22, 1.64, 0.05]} />
          <meshStandardMaterial
            color={selectedId === 'electrolyte' ? '#22C55E' : '#38BDF8'}
            transparent
            opacity={0.42}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function BatteryAnatomy3D({
  selectedId = 'cathode',
  spread = true,
  scratched = true,
}) {
  return (
    <ViewportCanvas
      camera={{ position: [0.6, 0.85, 4.1], fov: 42 }}
      fallbackLabel="Loading 3D battery layers..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4, 2, -4]} intensity={0.75} color="#DBEAFE" />
      <LayerStack selectedId={selectedId} spread={spread} scratched={scratched} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
