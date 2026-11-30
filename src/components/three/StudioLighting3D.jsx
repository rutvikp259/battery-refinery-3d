import { Environment, Lightformer, Sparkles } from '@react-three/drei';

/**
 * Apple/iOS hardware style studio softbox reflection rig (100% procedural, zero external HDR).
 * Uses long narrow light strips so curved titanium, glass, and copper catch crisp specular rims.
 */
export default function StudioLighting3D({
  sparkles = true,
  sparkleColor = '#7DD3FC',
  sparkleCount = 24,
  sparkleScale = [6, 3.2, 4],
}) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 6]} intensity={2.0} color="#ffffff" />
      <directionalLight position={[-6, 3, -4]} intensity={1.1} color="#7DD3FC" />
      <pointLight position={[0, 3.5, 3.2]} intensity={0.9} color="#FEF08A" />

      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3.5, 0, 0.2]}>
          {/* Overhead long Apple-style highlight strip */}
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#ffffff"
            scale={[12, 1.5, 1]}
            position={[0, 6, -1]}
          />
          {/* Top halo ring */}
          <Lightformer
            form="ring"
            intensity={2.0}
            color="#E0F2FE"
            scale={[5, 5, 1]}
            position={[0, 4.5, 2]}
          />
          {/* Cool cyan rim strip */}
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#38BDF8"
            scale={[10, 2.2, 1]}
            position={[-6.5, 1.5, 0.5]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Warm amber/copper specular highlight */}
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#FDE047"
            scale={[8, 2, 1]}
            position={[6.5, 1, 1.5]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          {/* Soft cool under-fill */}
          <Lightformer
            form="circle"
            intensity={0.9}
            color="#64748B"
            scale={[9, 9, 1]}
            position={[0, -4.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {sparkles && (
        <Sparkles
          count={sparkleCount}
          scale={sparkleScale}
          size={1.4}
          speed={0.3}
          opacity={0.4}
          color={sparkleColor}
        />
      )}
    </>
  );
}
