import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

function ReactorAssembly({ topColor, bottomColor, spinning }) {
  const paddleRef = useRef(null);
  const topLayerRef = useRef(null);

  useFrame((state, delta) => {
    if (paddleRef.current) {
      paddleRef.current.rotation.y += delta * (spinning ? 3.2 : 0.8);
    }
    if (topLayerRef.current) {
      topLayerRef.current.position.y = 0.55 + Math.sin(state.clock.elapsedTime * 1.8) * 0.025;
    }
  });

  return (
    <group rotation={[0.15, -0.45, 0]}>
      {/* Glass / FRP Outer Reactor Vessel */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.5, 2.2, 1.7]} />
        <meshStandardMaterial color="#93C5FD" transparent opacity={0.18} roughness={0.15} metalness={0.1} />
      </mesh>

      {/* Bottom Heavy Aqueous Liquid Layer */}
      <mesh position={[0, -0.42, 0]}>
        <boxGeometry args={[2.32, 1.15, 1.54]} />
        <meshStandardMaterial color={bottomColor} roughness={0.35} transparent opacity={0.86} />
      </mesh>

      {/* Top Lighter Organic / Floating Layer */}
      <mesh ref={topLayerRef} position={[0, 0.55, 0]}>
        <boxGeometry args={[2.32, 0.68, 1.54]} />
        <meshStandardMaterial color={topColor} roughness={0.28} transparent opacity={0.9} />
      </mesh>

      {/* Stirrer Shaft & Impeller Blades */}
      <group ref={paddleRef}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.5, 16]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.1, 0.14, 0.12]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.3, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[1.1, 0.14, 0.12]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Base Frame */}
      <mesh position={[0, -1.16, 0]}>
        <boxGeometry args={[2.7, 0.12, 1.9]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function ChemicalTank3D({ topColor = '#2563EB', bottomColor = '#334155', spinning = true }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 0.7, 4.2], fov: 42 }}
      fallbackLabel="Loading 3D reactor tank..."
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 4]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4, 2, -4]} intensity={0.7} color="#E0F2FE" />
      <ReactorAssembly topColor={topColor} bottomColor={bottomColor} spinning={spinning} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
