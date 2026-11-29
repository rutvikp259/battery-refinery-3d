import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

function CellAssembly({ exploded }) {
  const groupRef = useRef(null);
  const offsetRef = useRef(0);
  const casingRef = useRef(null);
  const cathodeRef = useRef(null);
  const separatorRef = useRef(null);
  const anodeRef = useRef(null);
  const coreRef = useRef(null);
  const capRef = useRef(null);
  const baseRef = useRef(null);

  useFrame((_, delta) => {
    const target = exploded ? 0.68 : 0;
    offsetRef.current += (target - offsetRef.current) * Math.min(1, delta * 5);
    const o = offsetRef.current;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
    if (casingRef.current) casingRef.current.position.x = -o * 0.75;
    if (cathodeRef.current) cathodeRef.current.position.x = -o * 0.15;
    if (separatorRef.current) separatorRef.current.position.x = o * 0.35;
    if (anodeRef.current) anodeRef.current.position.x = o * 0.85;
    if (coreRef.current) coreRef.current.position.x = o * 1.25;
    if (capRef.current) capRef.current.position.y = 1.56 + o * 0.55;
    if (baseRef.current) baseRef.current.position.y = -1.46 - o * 0.45;
  });

  return (
    <group ref={groupRef} rotation={[0.18, 0.4, -0.1]}>
      {/* Positive Cap */}
      <mesh ref={capRef} position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.32, 0.36, 0.16, 32]} />
        <meshStandardMaterial color="#E5E7EB" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Top Seal Ring */}
      <mesh position={[0, 1.44, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.08, 32]} />
        <meshStandardMaterial color="#B9F12F" roughness={0.45} />
      </mesh>

      {/* Outer Steel Casing */}
      <mesh ref={casingRef}>
        <cylinderGeometry args={[0.84, 0.84, 2.78, 40, 1, true, 0.7, Math.PI * 1.45]} />
        <meshStandardMaterial color="#64748B" metalness={0.8} roughness={0.25} side={2} />
      </mesh>

      {/* Cathode (Aluminium Foil + NMC/LCO Powder) */}
      <mesh ref={cathodeRef}>
        <cylinderGeometry args={[0.72, 0.72, 2.54, 36, 1, true, 0.5, Math.PI * 1.65]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.55} roughness={0.35} side={2} />
      </mesh>

      {/* Plastic Separator */}
      <mesh ref={separatorRef}>
        <cylinderGeometry args={[0.58, 0.58, 2.58, 36, 1, true, 0.3, Math.PI * 1.8]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.65} transparent opacity={0.82} side={2} />
      </mesh>

      {/* Anode (Copper Foil + Graphite) */}
      <mesh ref={anodeRef}>
        <cylinderGeometry args={[0.44, 0.44, 2.5, 32, 1, true, 0.15, Math.PI * 1.85]} />
        <meshStandardMaterial color="#D97706" metalness={0.78} roughness={0.28} side={2} />
      </mesh>

      {/* Electrolyte Core */}
      <mesh ref={coreRef}>
        <cylinderGeometry args={[0.18, 0.18, 2.54, 24]} />
        <meshStandardMaterial color="#22C55E" metalness={0.15} roughness={0.3} transparent opacity={0.88} />
      </mesh>

      {/* Negative Bottom Plate */}
      <mesh ref={baseRef} position={[0, -1.46, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.08, 32]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.22} />
      </mesh>
    </group>
  );
}

export default function BatteryCell3D({ exploded = false }) {
  return (
    <ViewportCanvas
      camera={{ position: [0.3, 0.5, 4.3], fov: 42 }}
      fallbackLabel="Loading 3D battery view..."
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-4, -3, -3]} intensity={0.9} color="#BAE6FD" />
      <pointLight position={[2, 2, 3]} intensity={0.8} color="#FEF08A" />
      <CellAssembly exploded={exploded} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
