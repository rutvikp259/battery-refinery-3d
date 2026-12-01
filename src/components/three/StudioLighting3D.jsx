import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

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
  return (
    <>
      <ambientLight intensity={0.62} />
      <hemisphereLight args={['#F8FAFC', '#64748B', 0.85]} />
      <directionalLight position={[4.5, 7, 5]} intensity={1.35} color="#FFFBF5" />
      <directionalLight position={[-5, 3, -3.5]} intensity={0.65} color="#E2E8F0" />
      <pointLight position={[0, 3, 4]} intensity={0.45} color="#FFFFFF" />

      <Environment resolution={256} frames={1}>
        {/* Soft neutral studio dome backdrop so curved metals have smooth wrap, never harsh black bands */}
        <mesh scale={30}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#94A3B8" side={THREE.BackSide} />
        </mesh>

        <group rotation={[-Math.PI / 4, 0, 0.15]}>
          {/* Broad diffused overhead softbox */}
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#FFFFFF"
            scale={[18, 12, 1]}
            position={[0, 7, 1]}
          />
          {/* Left natural daylight diffuser */}
          <Lightformer
            form="rect"
            intensity={1.15}
            color="#F1F5F9"
            scale={[16, 10, 1]}
            position={[-8, 1.5, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Right gentle warm studio fill */}
          <Lightformer
            form="rect"
            intensity={1.05}
            color="#FFF7ED"
            scale={[16, 10, 1]}
            position={[8, 1.5, 2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          {/* Soft floor bounce */}
          <Lightformer
            form="circle"
            intensity={0.75}
            color="#CBD5E1"
            scale={[16, 16, 1]}
            position={[0, -6, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {sparkles && (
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
