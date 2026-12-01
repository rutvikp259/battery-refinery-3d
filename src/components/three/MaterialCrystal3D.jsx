import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';

function createPowderGrainTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, 0, 192, 192);
  for (let i = 0; i < 2200; i++) {
    const x = (i * 59) % 192;
    const y = (i * 101) % 192;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.24)';
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

function createPowderMoundGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.72),
    new THREE.Vector2(0.18, 0.68),
    new THREE.Vector2(0.45, 0.5),
    new THREE.Vector2(0.82, 0.2),
    new THREE.Vector2(1.16, 0.02),
    new THREE.Vector2(1.18, 0.0),
    new THREE.Vector2(0.0, 0.0),
  ];
  return new THREE.LatheGeometry(pts, 44);
}

function createSpecimenDishGeometry() {
  const pts = [
    new THREE.Vector2(0.0, -0.09),
    new THREE.Vector2(1.36, -0.09),
    new THREE.Vector2(1.44, -0.03),
    new THREE.Vector2(1.46, 0.1),
    new THREE.Vector2(1.36, 0.1),
    new THREE.Vector2(1.3, 0.0),
    new THREE.Vector2(0.0, 0.0),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

const CRYSTAL_SHARDS = [
  { pos: [-0.62, -0.22, 0.34], rot: [0.4, 0.5, 0.3], scale: [0.36, 0.62, 0.36] },
  { pos: [0.58, -0.18, -0.28], rot: [-0.35, 0.25, -0.35], scale: [0.4, 0.68, 0.38] },
  { pos: [0.16, -0.3, 0.62], rot: [0.52, -0.3, 0.22], scale: [0.32, 0.52, 0.32] },
  { pos: [-0.32, -0.28, -0.56], rot: [-0.45, -0.4, 0.28], scale: [0.3, 0.48, 0.3] },
  { pos: [0.48, -0.32, 0.44], rot: [0.3, 0.7, -0.4], scale: [0.26, 0.42, 0.26] },
];

function CrystalCluster({ color, isPowder }) {
  const groupRef = useRef(null);

  const powderTex = useMemo(() => createPowderGrainTexture(), []);
  const moundGeo = useMemo(() => createPowderMoundGeometry(), []);
  const dishGeo = useMemo(() => createSpecimenDishGeometry(), []);

  useEffect(() => {
    return () => {
      powderTex?.dispose();
      moundGeo.dispose();
      dishGeo.dispose();
    };
  }, [powderTex, moundGeo, dishGeo]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
      groupRef.current.rotation.x = state.pointer.y * 0.08;
    }
  });

  return (
    <group position={[0, -0.08, 0]} scale={0.94}>
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.12}>
        <group ref={groupRef}>
          {isPowder ? (
            <mesh geometry={moundGeo} position={[0, -0.78, 0]}>
              <meshPhysicalMaterial
                color={color}
                roughness={0.82}
                metalness={0.18}
                bumpMap={powderTex}
                bumpScale={0.02}
              />
            </mesh>
          ) : (
            <group>
              {/* Primary Faceted Salt Crystal */}
              <mesh position={[0, -0.05, 0]} rotation={[0.1, 0.2, 0.05]} scale={[0.58, 1.05, 0.58]}>
                <octahedronGeometry args={[0.78, 0]} />
                <meshPhysicalMaterial
                  color={color}
                  roughness={0.09}
                  metalness={0.22}
                  clearcoat={1}
                  clearcoatRoughness={0.05}
                  ior={1.58}
                />
              </mesh>
              {/* Secondary Faceted Satellite Shards */}
              {CRYSTAL_SHARDS.map((shard, idx) => (
                <mesh key={idx} position={shard.pos} rotation={shard.rot} scale={shard.scale}>
                  <octahedronGeometry args={[0.75, 0]} />
                  <meshPhysicalMaterial
                    color={color}
                    roughness={0.11}
                    metalness={0.22}
                    clearcoat={1}
                    clearcoatRoughness={0.06}
                    ior={1.56}
                  />
                </mesh>
              ))}
            </group>
          )}

          {/* Machined Mirror-Rimmed Stainless Lab Dish */}
          <mesh geometry={dishGeo} position={[0, -0.82, 0]}>
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.96}
              roughness={0.15}
              clearcoat={0.85}
            />
          </mesh>
        </group>
      </Float>

      <ContactShadows
        key={isPowder ? 'powder' : 'crystal'}
        position={[0, -1.16, 0]}
        opacity={0.46}
        scale={4.2}
        blur={2.4}
        far={2.4}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function MaterialCrystal3D({ color = '#2563EB', isPowder = false }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 0.72, 3.45], fov: 40 }}
      fallbackLabel="Loading 3D specimen..."
    >
      <StudioLighting3D sparkleCount={16} sparkleColor={color} sparkleScale={[3.4, 2.8, 3.4]} />
      <CrystalCluster color={color} isPowder={isPowder} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
