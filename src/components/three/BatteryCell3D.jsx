import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';

const ORBIT_IONS = [0, 1, 2, 3, 4, 5];

function createPerforatedTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#c8cfd8';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal foil weave
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  for (let y = 0; y < 256; y += 4) {
    ctx.fillRect(0, y, 256, 1);
  }

  // Micro-perforation pores staggered grid
  const stepX = 16;
  const stepY = 14;
  for (let row = 0; row < 20; row++) {
    const offsetX = row % 2 === 0 ? 0 : stepX / 2;
    for (let col = 0; col < 18; col++) {
      const cx = col * stepX + offsetX;
      const cy = row * stepY;
      ctx.beginPath();
      ctx.arc(cx, cy, 3.1, 0, Math.PI * 2);
      ctx.fillStyle = '#363d47';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx - 0.6, cy - 0.6, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = '#9099a6';
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  tex.needsUpdate = true;
  return tex;
}

function createBrushedMetalTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, 0, 256, 128);

  for (let i = 0; i < 280; i++) {
    const y = (i * 19) % 128;
    const alpha = 0.06 + ((i * 7) % 10) * 0.015;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(15,23,42,${alpha})`;
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  tex.needsUpdate = true;
  return tex;
}

function createThickArcGeometry(innerR, outerR, startAngle, endAngle, height, bevel = 0.016) {
  const shape = new THREE.Shape();
  const segs = 48;

  shape.absarc(0, 0, outerR, startAngle, endAngle, false);
  shape.lineTo(Math.cos(endAngle) * innerR, Math.sin(endAngle) * innerR);
  shape.absarc(0, 0, innerR, endAngle, startAngle, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.75,
    bevelSegments: 3,
    curveSegments: segs,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);
  return geo;
}

function createSpiralJellyRollGeometry(turns = 2.75, rStart = 0.11, rEnd = 0.45, thickness = 0.026, height = 1.78) {
  const steps = Math.floor(turns * 44);
  const outerPts = [];
  const innerPts = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const rCenter = rStart + (rEnd - rStart) * t;
    const rOut = rCenter + thickness / 2;
    const rIn = Math.max(0.06, rCenter - thickness / 2);
    outerPts.push(new THREE.Vector2(Math.cos(angle) * rOut, Math.sin(angle) * rOut));
    innerPts.push(new THREE.Vector2(Math.cos(angle) * rIn, Math.sin(angle) * rIn));
  }

  const shape = new THREE.Shape();
  shape.moveTo(outerPts[0].x, outerPts[0].y);
  for (let i = 1; i < outerPts.length; i++) {
    shape.lineTo(outerPts[i].x, outerPts[i].y);
  }
  for (let i = innerPts.length - 1; i >= 0; i--) {
    shape.lineTo(innerPts[i].x, innerPts[i].y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);
  return geo;
}

function createPerforatedGasketGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.64, 0, Math.PI * 2, false);

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.22, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  const ventCount = 8;
  for (let i = 0; i < ventCount; i++) {
    const a = (i / ventCount) * Math.PI * 2;
    const hole = new THREE.Path();
    hole.absarc(Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0.065, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 32,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -0.0225, 0);
  return geo;
}

function createTerminalCapGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.58, 0.03),
    new THREE.Vector2(0.46, 0.055),
    new THREE.Vector2(0.42, 0.115),
    new THREE.Vector2(0.28, 0.135),
    new THREE.Vector2(0.26, 0.21),
    new THREE.Vector2(0.22, 0.23),
    new THREE.Vector2(0.0, 0.23),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

function createBaseCupGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.66, 0.0),
    new THREE.Vector2(0.73, 0.04),
    new THREE.Vector2(0.73, 0.14),
    new THREE.Vector2(0.65, 0.14),
    new THREE.Vector2(0.64, 0.05),
    new THREE.Vector2(0.0, 0.05),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

function CellAssembly({ exploded }) {
  const rootRef = useRef(null);
  const progressRef = useRef(0);
  const casingRef = useRef(null);
  const cathodeRef = useRef(null);
  const copperRef = useRef(null);
  const spiralRef = useRef(null);
  const gasketRef = useRef(null);
  const crimpRingRef = useRef(null);
  const capRef = useRef(null);
  const baseRef = useRef(null);
  const tabRef = useRef(null);
  const ionRefs = useRef([]);

  const textures = useMemo(() => {
    const perforated = createPerforatedTexture();
    const brushed = createBrushedMetalTexture();
    return { perforated, brushed };
  }, []);

  const geometries = useMemo(() => {
    // Open 110-deg front cutaway sector centered toward +Z viewer (after rotateX(-PI/2), +Z maps to -PI/2)
    const outerCutaway = createThickArcGeometry(0.64, 0.74, -0.18 * Math.PI, 1.2 * Math.PI, 2.02, 0.018);
    const cathodeCutaway = createThickArcGeometry(0.56, 0.615, -0.24 * Math.PI, 1.24 * Math.PI, 1.9, 0.01);
    const copperCutaway = createThickArcGeometry(0.49, 0.535, -0.3 * Math.PI, 1.28 * Math.PI, 1.84, 0.008);
    const spiral = createSpiralJellyRollGeometry(2.75, 0.11, 0.44, 0.026, 1.78);
    const gasket = createPerforatedGasketGeometry();
    const cap = createTerminalCapGeometry();
    const base = createBaseCupGeometry();
    return { outerCutaway, cathodeCutaway, copperCutaway, spiral, gasket, cap, base };
  }, []);

  useEffect(() => {
    return () => {
      textures.perforated?.dispose();
      textures.brushed?.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [textures, geometries]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const target = exploded ? 1 : 0;
    progressRef.current += (target - progressRef.current) * Math.min(1, delta * 4.2);
    const p = progressRef.current;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.28 + Math.sin(t * 0.5) * 0.32 + state.pointer.x * 0.25,
        Math.min(1, delta * 3.5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.16 + state.pointer.y * 0.12,
        Math.min(1, delta * 3)
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        -0.07 - state.pointer.x * 0.09,
        Math.min(1, delta * 3)
      );
    }

    // Mechanical Y-axis + subtle radial X separation (CAD exploded view)
    if (casingRef.current) {
      casingRef.current.position.set(-p * 0.38, -p * 0.05, 0);
    }
    if (cathodeRef.current) {
      cathodeRef.current.position.set(-p * 0.16, p * 0.06, 0);
    }
    if (copperRef.current) {
      copperRef.current.position.set(p * 0.24, p * 0.14, 0);
    }
    if (spiralRef.current) {
      spiralRef.current.position.set(p * 0.04, p * 0.1, 0);
    }
    if (tabRef.current) {
      tabRef.current.position.set(p * 0.04, 0.94 + p * 0.18, 0);
    }
    if (gasketRef.current) {
      gasketRef.current.position.set(0, 1.04 + p * 0.28, 0);
    }
    if (crimpRingRef.current) {
      crimpRingRef.current.position.set(0, 1.11 + p * 0.43, 0);
    }
    if (capRef.current) {
      capRef.current.position.set(0, 1.14 + p * 0.58, 0);
    }
    if (baseRef.current) {
      baseRef.current.position.set(-p * 0.1, -1.12 - p * 0.36, 0);
    }

    ORBIT_IONS.forEach((idx) => {
      const ion = ionRefs.current[idx];
      if (!ion) return;
      const angle = t * (0.7 + (idx % 3) * 0.15) + (idx * Math.PI * 2) / ORBIT_IONS.length;
      const radius = 0.88 + p * 0.36 + Math.sin(t * 1.5 + idx) * 0.04;
      const yPos = (idx - 2.5) * 0.32 + Math.cos(t * 1.6 + idx) * 0.08;
      ion.position.set(Math.cos(angle) * radius, yPos, Math.sin(angle) * radius);
    });
  });

  return (
    <group position={[0, -0.02, 0]} scale={0.86}>
      <Float speed={1.35} rotationIntensity={0.05} floatIntensity={0.14}>
        <group ref={rootRef} rotation={[0.16, -0.28, -0.07]}>
          {/* Thick Extruded Brushed Stainless Steel Outer Shell */}
          <mesh ref={casingRef} geometry={geometries.outerCutaway}>
            <meshPhysicalMaterial
              color="#9CA3AF"
              metalness={0.94}
              roughness={0.22}
              roughnessMap={textures.brushed}
              bumpMap={textures.brushed}
              bumpScale={0.008}
              clearcoat={0.65}
              clearcoatRoughness={0.14}
            />
          </mesh>

          {/* Dark Graphite / Carbon Cathode Slurry Layer */}
          <mesh ref={cathodeRef} geometry={geometries.cathodeCutaway}>
            <meshStandardMaterial
              color="#1E2028"
              metalness={0.32}
              roughness={0.68}
              bumpMap={textures.brushed}
              bumpScale={0.006}
            />
          </mesh>

          {/* Burnished Copper Collector Sheet */}
          <mesh ref={copperRef} geometry={geometries.copperCutaway}>
            <meshPhysicalMaterial
              color="#D97A3E"
              metalness={0.93}
              roughness={0.2}
              roughnessMap={textures.brushed}
              clearcoat={0.55}
              clearcoatRoughness={0.16}
            />
          </mesh>

          {/* Central Multi-Turn Perforated Spiral Jelly Roll */}
          <mesh ref={spiralRef} geometry={geometries.spiral}>
            <meshPhysicalMaterial
              color="#E2E8F0"
              metalness={0.58}
              roughness={0.32}
              bumpMap={textures.perforated}
              bumpScale={0.018}
              roughnessMap={textures.perforated}
              clearcoat={0.3}
            />
          </mesh>

          {/* Center Mandrel Pin + Copper Anode Collector Tab */}
          <group ref={tabRef} position={[0, 0.94, 0]}>
            <mesh position={[0, -0.42, 0]}>
              <cylinderGeometry args={[0.055, 0.055, 1.05, 24]} />
              <meshPhysicalMaterial color="#CBD5E1" metalness={0.96} roughness={0.15} />
            </mesh>
            <mesh position={[0.08, 0.08, 0]} rotation={[0, 0, -0.22]}>
              <boxGeometry args={[0.14, 0.22, 0.025]} />
              <meshPhysicalMaterial color="#E57E38" metalness={0.94} roughness={0.18} />
            </mesh>
          </group>

          {/* Perforated PTFE Insulator Gasket Washer */}
          <mesh ref={gasketRef} geometry={geometries.gasket} position={[0, 1.04, 0]}>
            <meshPhysicalMaterial
              color="#E5E7EB"
              metalness={0.12}
              roughness={0.36}
              clearcoat={0.25}
            />
          </mesh>

          {/* Crimp Seal Retaining Ring */}
          <mesh ref={crimpRingRef} position={[0, 1.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.64, 0.036, 16, 48]} />
            <meshPhysicalMaterial color="#E57E38" metalness={0.65} roughness={0.24} clearcoat={0.6} />
          </mesh>

          {/* Precision Machined Chrome Positive Terminal Cap */}
          <mesh ref={capRef} geometry={geometries.cap} position={[0, 1.14, 0]}>
            <meshPhysicalMaterial
              color="#F8FAFC"
              metalness={0.98}
              roughness={0.09}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>

          {/* Brushed Stainless Negative Base Cup */}
          <mesh ref={baseRef} geometry={geometries.base} position={[0, -1.12, 0]}>
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.95}
              roughness={0.16}
              roughnessMap={textures.brushed}
              clearcoat={0.75}
            />
          </mesh>

          {/* Subtle Precision Lithium Micro-Ions */}
          {ORBIT_IONS.map((idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                ionRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.024, 12, 12]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#E57E38' : '#A78BFA'}
                emissive={idx % 2 === 0 ? '#E57E38' : '#8B5CF6'}
                emissiveIntensity={1.1}
              />
            </mesh>
          ))}
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.62, 0]}
        opacity={0.48}
        scale={5.0}
        blur={2.4}
        far={3.0}
        color="#020617"
      />
    </group>
  );
}

export default function BatteryCell3D({ exploded = false }) {
  return (
    <ViewportCanvas
      camera={{ position: [0.32, 0.88, 5.2], fov: 37 }}
      fallbackLabel="Loading 3D battery view..."
      eager={true}
    >
      <StudioLighting3D sparkleCount={16} sparkleColor="#E57E38" sparkleScale={[4.0, 3.4, 4.0]} />
      <CellAssembly exploded={exploded} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
