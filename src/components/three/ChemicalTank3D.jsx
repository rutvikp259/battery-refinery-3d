import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const CORNERS = [
  [-1.2, -0.8],
  [1.2, -0.8],
  [-1.2, 0.8],
  [1.2, 0.8],
];

function ReactorAssembly({ topColor, bottomColor, spinning }) {
  const paddleRef = useRef(null);
  const topLayerRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (paddleRef.current) {
      paddleRef.current.rotation.y += delta * (spinning ? 3.2 : 0.8);
    }
    if (topLayerRef.current) {
      topLayerRef.current.position.y = 0.54 + Math.sin(state.clock.elapsedTime * 1.8) * 0.014;
    }
  });

  return (
    <group position={[0, -0.04, 0]} scale={0.92}>
      <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={0.03} floatIntensity={0.08}>
        <group rotation={[0.16, -0.45, 0]}>
          {/* Machined Steel Skid Base & Bottom Drive Bearing */}
          <RoundedBox args={[2.76, 0.14, 1.96]} radius={0.04} smoothness={4} position={[0, -1.16, 0]}>
            <meshPhysicalMaterial color="#1E293B" metalness={0.88} roughness={0.26} clearcoat={0.5} />
          </RoundedBox>
          <mesh position={[0, -1.04, 0]}>
            <cylinderGeometry args={[0.15, 0.18, 0.14, 24]} />
            <meshPhysicalMaterial color="#94A3B8" metalness={0.94} roughness={0.16} />
          </mesh>

          {/* Feed & Discharge Flange Nozzles */}
          <mesh position={[-1.36, 0.56, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.28, 18]} />
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.16} />
          </mesh>
          <mesh position={[1.36, -0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.28, 18]} />
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.16} />
          </mesh>

          {/* Corner Stainless Tie Rods */}
          {CORNERS.map(([x, z], idx) => (
            <mesh key={idx} position={[x, 0, z]}>
              <cylinderGeometry args={[0.04, 0.04, 2.28, 16]} />
              <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.16} />
            </mesh>
          ))}

          {/* Top Structural Clamp Collar & Agitator Motor Drive */}
          <RoundedBox args={[2.68, 0.1, 1.88]} radius={0.03} smoothness={3} position={[0, 1.12, 0]}>
            <meshPhysicalMaterial color="#334155" metalness={0.88} roughness={0.25} />
          </RoundedBox>
          <mesh position={[0, 1.32, 0]}>
            <cylinderGeometry args={[0.24, 0.28, 0.3, 28]} />
            <meshPhysicalMaterial color="#475569" metalness={0.9} roughness={0.22} clearcoat={0.6} />
          </mesh>

          {/* Heavy Aqueous Metal-Rich Bottom Phase (flush interface) */}
          <RoundedBox args={[2.28, 1.18, 1.52]} radius={0.04} smoothness={3} position={[0, -0.4, 0]}>
            <meshPhysicalMaterial
              color={bottomColor}
              roughness={0.22}
              metalness={0.15}
              clearcoat={0.8}
              transparent
              opacity={0.88}
            />
          </RoundedBox>

          {/* Lighter Organic Solvent Top Phase */}
          <RoundedBox
            ref={topLayerRef}
            args={[2.28, 0.72, 1.52]}
            radius={0.04}
            smoothness={3}
            position={[0, 0.54, 0]}
          >
            <meshPhysicalMaterial
              color={topColor}
              roughness={0.15}
              metalness={0.12}
              clearcoat={0.9}
              transparent
              opacity={0.92}
            />
          </RoundedBox>

          {/* Chrome Impeller Shaft & Pitched Turbine Blades */}
          <group ref={paddleRef}>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.055, 0.055, 2.35, 20]} />
              <meshPhysicalMaterial color="#F8FAFC" metalness={0.98} roughness={0.1} clearcoat={1} />
            </mesh>
            <RoundedBox
              args={[1.15, 0.14, 0.1]}
              radius={0.02}
              smoothness={2}
              position={[0, -0.32, 0]}
              rotation={[0.3, 0, 0]}
            >
              <meshPhysicalMaterial color="#F1F5F9" metalness={0.96} roughness={0.14} />
            </RoundedBox>
            <RoundedBox
              args={[1.15, 0.14, 0.1]}
              radius={0.02}
              smoothness={2}
              position={[0, -0.32, 0]}
              rotation={[0.3, Math.PI / 2, 0]}
            >
              <meshPhysicalMaterial color="#F1F5F9" metalness={0.96} roughness={0.14} />
            </RoundedBox>
          </group>

          {/* Optical Borosilicate Outer Glass Vessel */}
          <RoundedBox args={[2.5, 2.2, 1.7]} radius={0.07} smoothness={4}>
            <meshPhysicalMaterial
              color="#BAE6FD"
              roughness={0.04}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.04}
              ior={1.5}
              transparent
              opacity={0.22}
            />
          </RoundedBox>
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.42, 0]}
        opacity={0.46}
        scale={5.2}
        blur={2.4}
        far={2.8}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function ChemicalTank3D({
  topColor = '#2563EB',
  bottomColor = '#334155',
  spinning = true,
}) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 0.78, 4.35], fov: 40 }}
      fallbackLabel="Loading 3D reactor tank..."
    >
      <StudioLighting3D sparkleCount={14} sparkleColor="#38BDF8" sparkleScale={[4.0, 3.0, 4.0]} />
      <ReactorAssembly topColor={topColor} bottomColor={bottomColor} spinning={spinning} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
    </ViewportCanvas>
  );
}
