import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

function createPerforatedMembraneTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#dde3ea';
  ctx.fillRect(0, 0, 256, 256);

  const stepX = 14;
  const stepY = 12;
  for (let row = 0; row < 24; row++) {
    const offsetX = row % 2 === 0 ? 0 : stepX / 2;
    for (let col = 0; col < 20; col++) {
      const cx = col * stepX + offsetX;
      const cy = row * stepY;
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#64748b';
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.needsUpdate = true;
  return tex;
}

function createBrushedGrainTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 240; i++) {
    const y = (i * 17) % 128;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.11)';
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.needsUpdate = true;
  return tex;
}

function createSlurryGrainTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#64748b';
  ctx.fillRect(0, 0, 192, 192);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 53) % 192;
    const y = (i * 97) % 192;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.needsUpdate = true;
  return tex;
}

function LayerStack({ selectedId, spread, scratched }) {
  const groupRef = useRef(null);
  const spreadRef = useRef(spread ? 1 : 0);
  const refs = useRef({});
  const electrolyteDropsRef = useRef([]);
  const reducedMotion = usePrefersReducedMotion();

  const textures = useMemo(() => {
    return {
      perforated: createPerforatedMembraneTexture(),
      brushed: createBrushedGrainTexture(),
      slurry: createSlurryGrainTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.perforated?.dispose();
      textures.brushed?.dispose();
      textures.slurry?.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetSpread = spread ? 1 : 0;
    spreadRef.current += (targetSpread - spreadRef.current) * Math.min(1, delta * 5.2);
    const s = spreadRef.current;

    const baseZ = {
      casing: -0.92,
      cathode: -0.46,
      separator: 0,
      anode: 0.46,
      electrolyte: 0.92,
    };

    Object.entries(baseZ).forEach(([id, zVal]) => {
      const meshGroup = refs.current[id];
      if (!meshGroup) return;
      const targetZ = zVal * (0.24 + s * 0.96);
      const highlightLift = selectedId === id ? 0.24 : 0;
      meshGroup.position.z += (targetZ - meshGroup.position.z) * Math.min(1, delta * 6);
      meshGroup.position.y += (highlightLift - meshGroup.position.y) * Math.min(1, delta * 6);
    });

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y =
        -0.42 + Math.sin(t * 0.5) * 0.14 + state.pointer.x * 0.12;
      groupRef.current.rotation.x = 0.2 + state.pointer.y * 0.08;
    }

    if (!reducedMotion) {
      electrolyteDropsRef.current.forEach((drop, idx) => {
        if (!drop) return;
        drop.position.y = Math.sin(t * 1.4 + idx * 1.3) * 0.34;
      });
    }
  });

  return (
    <group position={[0, -0.06, 0]} scale={0.94}>
      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.04} floatIntensity={0.12}>
        <group ref={groupRef} rotation={[0.2, -0.42, 0]}>
          {/* 1. Brushed Stainless Steel Outer Casing */}
          <group
            ref={(el) => {
              refs.current.casing = el;
            }}
          >
            <RoundedBox args={[2.38, 1.76, 0.08]} radius={0.04} smoothness={4}>
              <meshPhysicalMaterial
                color={selectedId === 'casing' ? '#CBD5E1' : '#64748B'}
                metalness={0.94}
                roughness={0.22}
                roughnessMap={textures.brushed}
                bumpMap={textures.brushed}
                bumpScale={0.006}
                clearcoat={0.7}
                clearcoatRoughness={0.12}
              />
            </RoundedBox>
            {/* Machined perimeter frame accent */}
            <RoundedBox args={[2.12, 1.5, 0.095]} radius={0.025} smoothness={3}>
              <meshPhysicalMaterial
                color="#334155"
                metalness={0.85}
                roughness={0.34}
                clearcoat={0.4}
              />
            </RoundedBox>
          </group>

          {/* 2. Cathode: Mirror Aluminium Foil + NMC Black Slurry + Welded Tab */}
          <group
            ref={(el) => {
              refs.current.cathode = el;
            }}
          >
            <RoundedBox args={[2.12, 1.56, 0.036]} radius={0.02} smoothness={3}>
              <meshPhysicalMaterial
                color="#F1F5F9"
                metalness={0.98}
                roughness={0.11}
                roughnessMap={textures.brushed}
                clearcoat={0.95}
              />
            </RoundedBox>

            {/* Dark NMC powder active coating (splits smoothly when scratched) */}
            <RoundedBox
              args={[scratched ? 1.06 : 2.0, 1.44, 0.072]}
              radius={0.015}
              smoothness={3}
              position={[scratched ? -0.44 : 0, 0, 0]}
            >
              <meshStandardMaterial
                color={selectedId === 'cathode' ? '#1E293B' : '#14171F'}
                roughness={0.84}
                metalness={0.22}
                bumpMap={textures.slurry}
                bumpScale={0.014}
              />
            </RoundedBox>

            {scratched && (
              <RoundedBox
                args={[0.62, 1.44, 0.072]}
                radius={0.015}
                smoothness={3}
                position={[0.66, 0, 0]}
              >
                <meshStandardMaterial
                  color={selectedId === 'cathode' ? '#1E293B' : '#14171F'}
                  roughness={0.84}
                  metalness={0.22}
                  bumpMap={textures.slurry}
                  bumpScale={0.014}
                />
              </RoundedBox>
            )}

            {/* Welded Aluminium Collector Tab */}
            <RoundedBox
              args={[0.3, 0.34, 0.038]}
              radius={0.014}
              smoothness={3}
              position={[-0.65, 0.9, 0]}
            >
              <meshPhysicalMaterial
                color="#F8FAFC"
                metalness={0.96}
                roughness={0.12}
                clearcoat={0.9}
              />
            </RoundedBox>
          </group>

          {/* 3. Microporous Perforated Separator Membrane */}
          <group
            ref={(el) => {
              refs.current.separator = el;
            }}
          >
            <RoundedBox args={[2.2, 1.62, 0.038]} radius={0.02} smoothness={3}>
              <meshPhysicalMaterial
                color="#E2E8F0"
                roughness={0.34}
                metalness={0.08}
                bumpMap={textures.perforated}
                bumpScale={0.016}
                roughnessMap={textures.perforated}
                transparent
                opacity={selectedId === 'separator' ? 0.94 : 0.78}
                clearcoat={0.4}
              />
            </RoundedBox>
          </group>

          {/* 4. Anode: Burnished Copper Foil + Matte Graphite Coating + Copper Tab */}
          <group
            ref={(el) => {
              refs.current.anode = el;
            }}
          >
            <RoundedBox args={[2.12, 1.56, 0.036]} radius={0.02} smoothness={3}>
              <meshPhysicalMaterial
                color="#D97A3E"
                metalness={0.95}
                roughness={0.18}
                roughnessMap={textures.brushed}
                clearcoat={0.75}
              />
            </RoundedBox>
            <RoundedBox args={[1.94, 1.42, 0.068]} radius={0.015} smoothness={3}>
              <meshStandardMaterial
                color={selectedId === 'anode' ? '#27272A' : '#18181B'}
                roughness={0.86}
                metalness={0.2}
                bumpMap={textures.slurry}
                bumpScale={0.012}
              />
            </RoundedBox>
            <RoundedBox
              args={[0.3, 0.34, 0.038]}
              radius={0.014}
              smoothness={3}
              position={[0.65, 0.9, 0]}
            >
              <meshPhysicalMaterial
                color="#E57E38"
                metalness={0.95}
                roughness={0.18}
                clearcoat={0.75}
              />
            </RoundedBox>
          </group>

          {/* 5. Optical Liquid Electrolyte Film + Suspended Micro-Ions */}
          <group
            ref={(el) => {
              refs.current.electrolyte = el;
            }}
          >
            <RoundedBox args={[2.22, 1.64, 0.044]} radius={0.022} smoothness={3}>
              <meshPhysicalMaterial
                color={selectedId === 'electrolyte' ? '#34D399' : '#38BDF8'}
                roughness={0.06}
                metalness={0.05}
                clearcoat={1}
                clearcoatRoughness={0.04}
                ior={1.48}
                transparent
                opacity={selectedId === 'electrolyte' ? 0.5 : 0.32}
              />
            </RoundedBox>

            {[-0.6, -0.2, 0.2, 0.6].map((xPos, idx) => (
              <mesh
                key={idx}
                ref={(el) => {
                  electrolyteDropsRef.current[idx] = el;
                }}
                position={[xPos, 0, 0]}
              >
                <sphereGeometry args={[0.042, 14, 14]} />
                <meshStandardMaterial
                  color={selectedId === 'electrolyte' ? '#6EE7B7' : '#E57E38'}
                  emissive={selectedId === 'electrolyte' ? '#10B981' : '#E57E38'}
                  emissiveIntensity={1.1}
                />
              </mesh>
            ))}
          </group>
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.38, 0]}
        opacity={0.45}
        scale={5.4}
        blur={2.4}
        far={2.6}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function BatteryAnatomy3D({
  selectedId = 'cathode',
  spread = true,
  scratched = true,
}) {
  return (
    <ViewportCanvas
      camera={{ position: [0.55, 0.85, 4.35], fov: 40 }}
      fallbackLabel="Loading 3D battery layers..."
    >
      <StudioLighting3D sparkleCount={14} sparkleColor="#E57E38" sparkleScale={[4.2, 3.0, 4.2]} />
      <LayerStack selectedId={selectedId} spread={spread} scratched={scratched} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
    </ViewportCanvas>
  );
}
