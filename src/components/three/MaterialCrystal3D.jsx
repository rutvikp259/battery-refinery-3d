import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

function CrystalCluster({ color, isPowder }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  if (isPowder) {
    return (
      <group ref={groupRef}>
        {/* Fine battery-grade powder mound / graphite puck */}
        <mesh position={[0, -0.35, 0]}>
          <coneGeometry args={[1.2, 1.1, 32]} />
          <meshStandardMaterial color={color} roughness={0.75} metalness={0.15} />
        </mesh>
        <mesh position={[0, -0.95, 0]}>
          <cylinderGeometry args={[1.45, 1.5, 0.14, 36]} />
          <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      {/* Central Crystal */}
      <mesh position={[0, 0.1, 0]} rotation={[0.1, 0.2, 0.05]}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.35} />
      </mesh>
      {/* Surrounding Crystal Shards */}
      <mesh position={[-0.65, -0.25, 0.35]} rotation={[0.4, 0.5, 0.3]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color={color} roughness={0.22} metalness={0.35} />
      </mesh>
      <mesh position={[0.62, -0.2, -0.3]} rotation={[-0.3, 0.2, -0.4]}>
        <octahedronGeometry args={[0.46, 0]} />
        <meshStandardMaterial color={color} roughness={0.22} metalness={0.35} />
      </mesh>
      <mesh position={[0.15, -0.35, 0.65]} rotation={[0.5, -0.3, 0.2]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.3} />
      </mesh>
      {/* Specimen Dish */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[1.35, 1.4, 0.14, 36]} />
        <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
      </mesh>
    </group>
  );
}

export default function MaterialCrystal3D({ color = '#2563EB', isPowder = false }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 0.65, 3.3], fov: 42 }}
      fallbackLabel="Loading 3D specimen..."
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-3, 1, -3]} intensity={0.8} color="#DBEAFE" />
      <CrystalCluster color={color} isPowder={isPowder} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
