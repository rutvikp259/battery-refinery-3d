/*!
 * SPDX-License-Identifier: Apache-2.0
 * Author: Rutvik Patel (https://github.com/rutvikp259/battery-refinery-3d)
 */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

function createPowderGrainTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4200; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const shade = i % 3 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.28)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Natural angle-of-repose powder mound geometry.
 * Points ordered bottom-to-top so LatheGeometry face normals point outward.
 */
function createPowderMoundGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(1.16, 0.0),
    new THREE.Vector2(1.1, 0.05),
    new THREE.Vector2(0.84, 0.24),
    new THREE.Vector2(0.52, 0.48),
    new THREE.Vector2(0.24, 0.68),
    new THREE.Vector2(0.08, 0.74),
    new THREE.Vector2(0.0, 0.75),
  ];
  const geo = new THREE.LatheGeometry(pts, 48);

  // Subtle organic ripple so the powder heap looks naturally poured, never a sterile cone
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.04 && y > 0.02) {
      const ang = Math.atan2(z, x);
      const wave =
        Math.sin(ang * 3 + r * 4) * 0.024 +
        Math.cos(ang * 5 - r * 7) * 0.014;
      const radialFactor = Math.min(1, r / 0.8);
      pos.setY(i, Math.max(0.01, y + wave * radialFactor));
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function createSpecimenDishGeometry() {
  const pts = [
    new THREE.Vector2(0.0, -0.09),
    new THREE.Vector2(1.36, -0.09),
    new THREE.Vector2(1.44, -0.03),
    new THREE.Vector2(1.46, 0.12),
    new THREE.Vector2(1.37, 0.12),
    new THREE.Vector2(1.31, 0.01),
    new THREE.Vector2(0.0, 0.01),
  ];
  return new THREE.LatheGeometry(pts, 56);
}

const POWDER_GRANULES = [
  { pos: [-0.42, -0.52, 0.56], r: 0.075 },
  { pos: [0.58, -0.62, 0.44], r: 0.06 },
  { pos: [-0.72, -0.68, -0.26], r: 0.065 },
  { pos: [0.28, -0.36, -0.45], r: 0.07 },
  { pos: [-0.18, -0.2, 0.28], r: 0.068 },
  { pos: [0.46, -0.58, -0.54], r: 0.055 },
  { pos: [0.85, -0.74, 0.18], r: 0.045 },
  { pos: [-0.88, -0.74, 0.24], r: 0.048 },
];

const CRYSTAL_SHARDS = [
  { pos: [-0.62, -0.22, 0.34], rot: [0.4, 0.5, 0.3], scale: [0.36, 0.62, 0.36] },
  { pos: [0.58, -0.18, -0.28], rot: [-0.35, 0.25, -0.35], scale: [0.4, 0.68, 0.38] },
  { pos: [0.16, -0.3, 0.62], rot: [0.52, -0.3, 0.22], scale: [0.32, 0.52, 0.32] },
  { pos: [-0.32, -0.28, -0.56], rot: [-0.45, -0.4, 0.28], scale: [0.3, 0.48, 0.3] },
  { pos: [0.48, -0.32, 0.44], rot: [0.3, 0.7, -0.4], scale: [0.26, 0.42, 0.26] },
];

function CrystalCluster({ color, isPowder }) {
  const groupRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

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
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
      groupRef.current.rotation.x = state.pointer.y * 0.08;
    }
  });

  return (
    <group position={[0, -0.06, 0]} scale={0.94}>
      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.05} floatIntensity={0.12}>
        <group ref={groupRef}>
          {isPowder ? (
            <group>
              {/* Sculpted Naturally Poured Reagent Powder Heap */}
              <mesh geometry={moundGeo} position={[0, -0.8, 0]}>
                <meshStandardMaterial
                  color={color}
                  roughness={0.92}
                  metalness={0.06}
                  bumpMap={powderTex}
                  bumpScale={0.032}
                />
              </mesh>
              {/* Fine Granular Clumps & Settled Grains Inside Tray */}
              {POWDER_GRANULES.map((grain, idx) => (
                <mesh key={idx} position={grain.pos} scale={[1.15, 0.72, 1.0]}>
                  <dodecahedronGeometry args={[grain.r, 0]} />
                  <meshStandardMaterial
                    color={color}
                    roughness={0.9}
                    metalness={0.08}
                    bumpMap={powderTex}
                    bumpScale={0.025}
                  />
                </mesh>
              ))}
              {/* Machined Stainless Lab Sampling Scoopula Resting on Rim */}
              <group position={[0.72, -0.58, 0.72]} rotation={[0.18, 0.55, -0.32]}>
                <mesh>
                  <cylinderGeometry args={[0.022, 0.026, 1.05, 14]} />
                  <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.16} clearcoat={0.8} />
                </mesh>
                <mesh position={[0, -0.54, 0]} scale={[1.4, 1.2, 0.45]}>
                  <sphereGeometry args={[0.065, 16, 12]} />
                  <meshPhysicalMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
                </mesh>
              </group>
            </group>
          ) : (
            <group position={[0, 0.06, 0]}>
              {/* Seeded Crystalline Salt Matrix Bed */}
              <mesh position={[0, -0.72, 0]}>
                <cylinderGeometry args={[0.52, 0.66, 0.14, 12]} />
                <meshPhysicalMaterial
                  color={color}
                  roughness={0.28}
                  metalness={0.18}
                  clearcoat={0.75}
                />
              </mesh>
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

          {/* Machined Titanium Watch-Glass Specimen Dish (DoubleSide safe inner bowl) */}
          <mesh geometry={dishGeo} position={[0, -0.82, 0]}>
            <meshPhysicalMaterial
              color="#475569"
              metalness={0.92}
              roughness={0.2}
              clearcoat={0.85}
              side={THREE.DoubleSide}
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
      camera={{ position: [0, 0.78, 3.45], fov: 40 }}
      fallbackLabel="Loading 3D specimen..."
    >
      <StudioLighting3D sparkleCount={14} sparkleColor={color} sparkleScale={[3.4, 2.8, 3.4]} />
      <CrystalCluster color={color} isPowder={isPowder} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
    </ViewportCanvas>
  );
}
