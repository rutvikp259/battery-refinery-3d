import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

const SCALE_CONFIG = {
  pilot: { bayCount: 1, speed: 0.45, coreColor: '#3B82F6' },
  commercial: { bayCount: 2, speed: 0.72, coreColor: '#0EA5E9' },
  mega: { bayCount: 4, speed: 1.05, coreColor: '#22C55E' },
};

const ORB_OFFSETS = [0, 0.25, 0.5, 0.75];

function ClosedLoopSystem({ scaleMode }) {
  const rotorRef = useRef(null);
  const orbRefs = useRef([]);
  const cfg = SCALE_CONFIG[scaleMode] || SCALE_CONFIG.commercial;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rotorRef.current) {
      rotorRef.current.rotation.y += delta * 0.16;
    }

    ORB_OFFSETS.forEach((offset, idx) => {
      const orb = orbRefs.current[idx];
      if (!orb) return;
      const angle = (t * cfg.speed + offset * Math.PI * 2) % (Math.PI * 2);
      orb.position.set(Math.cos(angle) * 1.75, 0.14 + Math.sin(t * 2 + idx) * 0.04, Math.sin(angle) * 1.75);
    });
  });

  return (
    <group position={[0, -0.15, 0]}>
      {/* Ground Circular Economy Ring Platform */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[2.45, 2.55, 0.14, 36]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>

      {/* Glowing Closed-Loop Flow Track */}
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.055, 14, 48]} />
        <meshStandardMaterial
          color={cfg.coreColor}
          emissive={cfg.coreColor}
          emissiveIntensity={0.45}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {/* Central Self-Built Modular Refinery Core (grows with Scale Mode) */}
      <group ref={rotorRef} position={[0, 0.12, 0]}>
        {Array.from({ length: cfg.bayCount }).map((_, idx) => {
          const angle = (idx / cfg.bayCount) * Math.PI * 2;
          const radius = cfg.bayCount === 1 ? 0 : 0.48;
          const px = Math.cos(angle) * radius;
          const pz = Math.sin(angle) * radius;
          return (
            <group key={idx} position={[px, 0, pz]}>
              {/* Molded Blue FRP Tank Pair */}
              <mesh position={[-0.12, 0.14, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.48, 16]} />
                <meshStandardMaterial color="#0284C7" metalness={0.35} roughness={0.28} />
              </mesh>
              <mesh position={[0.12, 0.1, 0]}>
                <cylinderGeometry args={[0.12, 0.12, 0.4, 16]} />
                <meshStandardMaterial
                  color={cfg.coreColor}
                  emissive={cfg.coreColor}
                  emissiveIntensity={0.3}
                  metalness={0.4}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Station 1 (Front): Spent EV / Device Packs */}
      <group position={[0, 0.1, 1.75]}>
        <mesh position={[-0.16, 0.04, 0]}>
          <boxGeometry args={[0.26, 0.34, 0.24]} />
          <meshStandardMaterial color="#EF4444" roughness={0.35} />
        </mesh>
        <mesh position={[0.16, 0.08, 0]}>
          <boxGeometry args={[0.26, 0.42, 0.24]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.35} />
        </mesh>
      </group>

      {/* Station 2 (Right): Mechanical Shredder & Black Mass */}
      <group position={[1.75, 0.12, 0]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.24, 0.42, 20]} />
          <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.08, 18]} />
          <meshStandardMaterial color="#18181B" roughness={0.85} />
        </mesh>
      </group>

      {/* Station 3 (Back): Hydrometallurgical Refining Line */}
      <group position={[0, 0.14, -1.75]}>
        {[-0.22, 0, 0.22].map((ox, i) => (
          <mesh key={i} position={[ox, 0.04, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.46, 14]} />
            <meshStandardMaterial color="#0EA5E9" metalness={0.4} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Station 4 (Left): Battery-Grade Recovered Salts & New Cells */}
      <group position={[-1.75, 0.12, 0]}>
        <mesh position={[-0.14, 0, 0.12]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#3B82F6" emissive="#2563EB" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.14, 0.04, -0.1]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#22C55E" emissive="#16A34A" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.02, 0.08, 0.18]}>
          <cylinderGeometry args={[0.08, 0.08, 0.34, 16]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.5} roughness={0.2} />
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
          <sphereGeometry args={[0.09, 14, 14]} />
          <meshStandardMaterial
            color="#FACC15"
            emissive="#FACC15"
            emissiveIntensity={0.95}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function CircularLoop3D({ scaleMode = 'commercial' }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 2.35, 4.3], fov: 42 }}
      fallbackLabel="Loading 3D closed-loop refinery scale..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 6]} intensity={1.75} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#BAE6FD" />
      <ClosedLoopSystem scaleMode={scaleMode} />
      <OrbitControls
        enableZoom={true}
        minDistance={2.8}
        maxDistance={7.5}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
