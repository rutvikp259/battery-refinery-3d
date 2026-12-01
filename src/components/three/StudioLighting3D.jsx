import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * Diffused natural product photography lighting rig (100% procedural, zero external HDR).
 * Uses broad, low-glare softboxes + warm/cool fill so metals look satin-brushed instead of mirror-clipped.
 */
export default function StudioLighting3D({
  sparkles = true,
  sparkleColor = '#E57E38',
  sparkleCount = 12,
  sparkleScale = [5, 3, 4],
}) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <>
      <ambientLight intensity={0.28} />
      <hemisphereLight args={['#F8FAFC', '#0F172A', 0.42]} />
      <directionalLight position={[4.5, 7, 5]} intensity={1.55} color="#FFFBF5" />
      <directionalLight position={[-5, 3, -3.5]} intensity={0.75} color="#DBEAFE" />
      <pointLight position={[0, 2.8, 4.2]} intensity={0.25} color="#FFFFFF" />

      <Environment resolution={32} frames={1}>
        {/* Deep neutral studio tent so dark metals stay rich & glossy instead of hazy grey */}
        <mesh scale={30}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#1E293B" side={THREE.BackSide} />
        </mesh>

        <group rotation={[-Math.PI / 4, 0, 0.15]}>
          {/* Broad diffused overhead softbox */}
          <Lightformer
            form="rect"
            intensity={1.75}
            color="#FFFFFF"
            scale={[18, 12, 1]}
            position={[0, 7, 1]}
          />
          {/* Left natural daylight diffuser */}
          <Lightformer
            form="rect"
            intensity={1.3}
            color="#F1F5F9"
            scale={[16, 10, 1]}
            position={[-8, 1.5, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Right gentle warm studio fill */}
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#FFF7ED"
            scale={[16, 10, 1]}
            position={[8, 1.5, 2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          {/* Subtle floor bounce */}
          <Lightformer
            form="circle"
            intensity={0.45}
            color="#64748B"
            scale={[16, 16, 1]}
            position={[0, -6, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {sparkles && !reducedMotion && (
        <Sparkles
          count={sparkleCount}
          scale={sparkleScale}
          size={1.2}
          speed={0.22}
          opacity={0.28}
          color={sparkleColor}
        />
      )}
    </>
  );
}
