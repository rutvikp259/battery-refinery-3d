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
import { useApp } from '../../hooks/useApp';
import { isDarkColor, mixHex } from '../../utils/colorUtils';

const CYMATIC_COUNT = 64;
const HALO_DUMMY = new THREE.Object3D();

// 20 luminous ions shuttling through perforated separator pores (amber + cool blue)
const FLOW_IONS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  y: -0.62 + ((i % 5) / 4) * 1.24,
  z: -0.24 + (Math.floor(i / 5) / 3) * 0.48,
  phase: i * 0.72,
  isAmber: i % 2 === 0,
}));

function createBatteryWrapTexture(swatches = ['#000000', '#1C0F29', '#E57E38']) {
  if (typeof document === 'undefined') return null;
  const W = 2048;
  const H = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const secondary30 = swatches[1] || '#1C0F29';
  const accent10 = swatches[2] || '#E57E38';

  const bodyBase = isDarkColor(secondary30)
    ? mixHex(secondary30, '#000000', 0.08)
    : mixHex(secondary30, '#000000', 0.16);
  const bodyHighlight = mixHex(secondary30, '#FFFFFF', 0.06);
  const bodyEdge = mixHex(secondary30, '#000000', 0.48);

  // Rich true-color gradient across 360 deg circumference without milky white wash
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, bodyEdge);
  grad.addColorStop(0.28, bodyBase);
  grad.addColorStop(0.5, bodyHighlight);
  grad.addColorStop(0.74, bodyBase);
  grad.addColorStop(1, bodyEdge);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle dark crimped collar borders at top/bottom sleeve seams
  ctx.fillStyle = mixHex(bodyEdge, '#000000', 0.45);
  ctx.fillRect(0, 0, W, 38);
  ctx.fillRect(0, H - 38, W, 38);

  // Crisp vivid accent stripes synced strictly to 10% theme accent
  ctx.fillStyle = accent10;
  ctx.fillRect(0, 56, W, 38);
  ctx.fillRect(0, H - 94, W, 38);

  ctx.fillStyle = mixHex(accent10, '#FFFFFF', 0.35);
  ctx.fillRect(0, 98, W, 4);
  ctx.fillRect(0, H - 98, W, 4);

  // Razor-sharp HD typography centered on +Z face (x = W / 2)
  const cx = W / 2;
  ctx.save();
  ctx.translate(cx, H / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 72px "Space Grotesk", "Segoe UI", sans-serif';
  ctx.fillText('3.7V  LITHIUM-ION', 0, -14);
  ctx.font = '600 30px "JetBrains Mono", monospace';
  ctx.fillStyle = mixHex(accent10, '#FFFFFF', 0.58);
  ctx.fillText('RECHARGEABLE CELL · 3000 mAh', 0, 46);
  ctx.restore();

  // Sharp vector polarity badges (+) and (-)
  ctx.strokeStyle = mixHex(accent10, '#FFFFFF', 0.48);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, 178, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 48px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('+', cx, 180);

  ctx.beginPath();
  ctx.arc(cx, H - 178, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillText('−', cx, H - 178);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createPerforatedTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#DCE3EC';
  ctx.fillRect(0, 0, 512, 512);

  const stepX = 32;
  const stepY = 28;
  for (let row = 0; row < 20; row++) {
    const offX = row % 2 === 0 ? 0 : stepX / 2;
    for (let col = 0; col < 18; col++) {
      const cx = col * stepX + offX;
      const cy = row * stepY;
      ctx.beginPath();
      ctx.arc(cx, cy, 7.2, 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createCarbonSlurryTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6400; i++) {
    const x = (i * 127) % 512;
    const y = (i * 229) % 512;
    const sz = 2 + (i % 3);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.28)';
    ctx.fillRect(x, y, sz, sz);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createSpiralCapGeometry(turns = 2.6, rStart = 0.09, rEnd = 0.38, thickness = 0.024) {
  const steps = Math.floor(turns * 44);
  const outerPts = [];
  const innerPts = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const rCenter = rStart + (rEnd - rStart) * t;
    const rOut = rCenter + thickness / 2;
    const rIn = Math.max(0.05, rCenter - thickness / 2);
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

  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false, curveSegments: 14 });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createSlottedRingGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.54, 0, Math.PI * 2, false);
  const inner = new THREE.Path();
  inner.absarc(0, 0, 0.24, 0, Math.PI * 2, true);
  shape.holes.push(inner);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const vent = new THREE.Path();
    vent.absarc(Math.cos(a) * 0.39, Math.sin(a) * 0.39, 0.052, 0, Math.PI * 2, true);
    shape.holes.push(vent);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.036,
    bevelEnabled: true,
    bevelThickness: 0.007,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 36,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -0.018, 0);
  return geo;
}

function createTerminalCapGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.52, 0.0),
    new THREE.Vector2(0.54, 0.025),
    new THREE.Vector2(0.42, 0.045),
    new THREE.Vector2(0.38, 0.095),
    new THREE.Vector2(0.25, 0.115),
    new THREE.Vector2(0.23, 0.19),
    new THREE.Vector2(0.19, 0.21),
    new THREE.Vector2(0.0, 0.21),
  ];
  return new THREE.LatheGeometry(pts, 96);
}

function createBaseCupGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.54, 0.0),
    new THREE.Vector2(0.608, 0.038),
    new THREE.Vector2(0.608, 0.11),
    new THREE.Vector2(0.56, 0.11),
    new THREE.Vector2(0.55, 0.045),
    new THREE.Vector2(0.0, 0.045),
  ];
  return new THREE.LatheGeometry(pts, 96);
}

function CellAssembly({ mode, swatches }) {
  const rootRef = useRef(null);
  const openAmt = useRef(mode === 'closed' ? 0 : 1);
  const flowAmt = useRef(mode === 'flow' ? 1 : 0);

  const sleeveRef = useRef(null);
  const sleeveMatRef = useRef(null);
  const leftShellRef = useRef(null);
  const rightShellRef = useRef(null);
  const spiralGroupRef = useRef(null);
  const flowPlatesRef = useRef(null);
  const leftPlateRef = useRef(null);
  const rightPlateRef = useRef(null);
  const membraneRef = useRef(null);
  const ringRef = useRef(null);
  const capRef = useRef(null);
  const baseRef = useRef(null);
  const ionRefs = useRef([]);
  const haloMeshRef = useRef(null);
  const haloMatRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const sw0 = swatches?.[0] || '#000000';
  const sw1 = swatches?.[1] || '#1C0F29';
  const sw2 = swatches?.[2] || '#E57E38';

  const wrapTex = useMemo(() => createBatteryWrapTexture([sw0, sw1, sw2]), [sw0, sw1, sw2]);
  const sharedTextures = useMemo(
    () => ({
      perforated: createPerforatedTexture(),
      carbon: createCarbonSlurryTexture(),
    }),
    []
  );

  const geometries = useMemo(
    () => ({
      spiralCap: createSpiralCapGeometry(),
      slottedRing: createSlottedRingGeometry(),
      cap: createTerminalCapGeometry(),
      base: createBaseCupGeometry(),
    }),
    []
  );

  useEffect(() => {
    if (sleeveMatRef.current) {
      sleeveMatRef.current.needsUpdate = true;
    }
    return () => {
      wrapTex?.dispose();
    };
  }, [wrapTex]);

  useEffect(() => {
    return () => {
      sharedTextures.perforated?.dispose();
      sharedTextures.carbon?.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [sharedTextures, geometries]);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const targetOpen = mode === 'closed' ? 0 : 1;
    const targetFlow = mode === 'flow' ? 1 : 0;

    openAmt.current += (targetOpen - openAmt.current) * Math.min(1, delta * 4.2);
    flowAmt.current += (targetFlow - flowAmt.current) * Math.min(1, delta * 4.2);

    const o = openAmt.current;
    const f = flowAmt.current;

    if (rootRef.current && !reducedMotion) {
      const closedYaw = Math.sin(t * 0.42) * 0.32 + state.pointer.x * 0.24;
      const openYaw = Math.sin(t * 0.36) * 0.14 + state.pointer.x * 0.22;
      const targetYaw = THREE.MathUtils.lerp(closedYaw, openYaw, o);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetYaw,
        Math.min(1, delta * 5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.15 + state.pointer.y * 0.08,
        Math.min(1, delta * 4)
      );
    }

    // 00:02 Video effect: colored 3.7V sleeve lifts straight up and fades out
    if (sleeveRef.current && sleeveMatRef.current) {
      sleeveRef.current.position.y = o * 1.75;
      sleeveMatRef.current.opacity = Math.max(0, 1 - o * 1.45);
      sleeveRef.current.visible = sleeveMatRef.current.opacity > 0.02;
    }

    // Top positive cap + slotted insulator float cleanly upward
    if (capRef.current) capRef.current.position.y = 1.03 + o * 0.44 + f * 0.1;
    if (ringRef.current) ringRef.current.position.y = 1.0 + o * 0.26 + f * 0.06;
    if (baseRef.current) baseRef.current.position.y = -1.07 - o * 0.26 - f * 0.08;

    // Steel outer split shell halves part wider in flow mode
    if (leftShellRef.current) {
      leftShellRef.current.position.set(-o * (0.48 + f * 0.56), 0, 0);
      leftShellRef.current.rotation.y = -o * 0.28;
    }
    if (rightShellRef.current) {
      rightShellRef.current.position.set(o * (0.48 + f * 0.56), 0, 0);
      rightShellRef.current.rotation.y = o * 0.28;
    }

    // Center spiral roll visible in Inside Cutaway; smoothly morphs out into flat Macro Plate Membrane in Ion Flow mode
    if (spiralGroupRef.current) {
      const spiralScale = Math.max(0.001, 1 - f);
      spiralGroupRef.current.scale.set(spiralScale, 1, spiralScale);
      spiralGroupRef.current.visible = f < 0.92;
    }

    if (flowPlatesRef.current) {
      flowPlatesRef.current.visible = f > 0.06;
      flowPlatesRef.current.scale.setScalar(THREE.MathUtils.clamp(0.4 + f * 0.6, 0, 1));
    }
    if (leftPlateRef.current) leftPlateRef.current.position.x = -0.68 * f;
    if (rightPlateRef.current) rightPlateRef.current.position.x = 0.68 * f;
    if (membraneRef.current) membraneRef.current.scale.set(1, 0.8 + f * 0.2, 0.8 + f * 0.2);

    // 00:05 Video effect: Amber + Blue glowing spheres streaming through perforated separator
    const ionVisibility = THREE.MathUtils.clamp(Math.max((o - 0.35) * 0.75, f), 0, 1);
    FLOW_IONS.forEach((ion, idx) => {
      const mesh = ionRefs.current[idx];
      if (!mesh) return;
      const span = 0.38 + f * 0.24;
      const xMove = Math.sin(t * 2.2 + ion.phase) * span;
      mesh.position.set(xMove, ion.y, ion.z);
      mesh.scale.setScalar(ionVisibility * (0.75 + f * 0.35));
    });

    // Local Cymatic Morphing Particle Halo (Outer ring -> Cutaway helix -> Ion dipole wave)
    const haloMesh = haloMeshRef.current;
    if (haloMesh) {
      const pScale = 0.72 + o * 0.22 + f * 0.28;
      for (let i = 0; i < CYMATIC_COUNT; i++) {
        const frac = i / CYMATIC_COUNT;
        const theta = frac * Math.PI * 2 + t * 0.26;

        // Form 1: Calm equatorial orbit around closed cell
        const r1 = 1.02 + Math.sin(theta * 3 - t * 0.9) * 0.06;
        const x1 = Math.cos(theta) * r1;
        const y1 = Math.sin(theta * 2 + t * 0.7) * 0.1;
        const z1 = Math.sin(theta) * r1;

        // Form 2: Tall cymatic spiral shell in Cutaway mode
        const r2 = 1.06 + Math.cos(theta * 4 + t * 1.1) * 0.12;
        const x2 = Math.cos(theta) * r2;
        const y2 = ((i % 2 === 0 ? 1 : -1) * Math.sin(frac * Math.PI * 2 + t * 0.6)) * 0.92;
        const z2 = Math.sin(theta) * r2;

        // Form 3: Figure-8 Lissajous ion dipole stream in Ion Flow mode
        const x3 = Math.cos(theta) * 1.24;
        const y3 = Math.sin(theta * 2 + t * 1.2) * 0.72;
        const z3 = Math.sin(theta) * 0.56;

        const mx = THREE.MathUtils.lerp(THREE.MathUtils.lerp(x1, x2, o), x3, f);
        const my = THREE.MathUtils.lerp(THREE.MathUtils.lerp(y1, y2, o), y3, f);
        const mz = THREE.MathUtils.lerp(THREE.MathUtils.lerp(z1, z2, o), z3, f);

        HALO_DUMMY.position.set(mx, my, mz);
        HALO_DUMMY.scale.setScalar(pScale * (0.75 + 0.35 * Math.sin(t * 2 + i)));
        HALO_DUMMY.updateMatrix();
        haloMesh.setMatrixAt(i, HALO_DUMMY.matrix);
      }
      haloMesh.instanceMatrix.needsUpdate = true;
    }

    if (haloMatRef.current) {
      haloMatRef.current.opacity = 0.38 + o * 0.18 + f * 0.24;
    }
  });

  return (
    <group position={[0, -0.02, 0]} scale={0.86}>
      <Float speed={reducedMotion ? 0 : 1.25} rotationIntensity={0.04} floatIntensity={0.08}>
        <instancedMesh ref={haloMeshRef} args={[null, null, CYMATIC_COUNT]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial
            ref={haloMatRef}
            color={sw2}
            transparent
            opacity={0.4}
            depthWrite={false}
          />
        </instancedMesh>
        <group ref={rootRef} rotation={[0.15, 0, 0]}>
          {/* Outer Metallic Theme-Matched 3.7V LITHIUM-ION Wrap Sleeve (96 segs ultra-smooth) */}
          <mesh ref={sleeveRef} rotation={[0, Math.PI, 0]}>
            <cylinderGeometry args={[0.602, 0.602, 2.02, 96, 1, true]} />
            <meshPhysicalMaterial
              ref={sleeveMatRef}
              map={wrapTex}
              metalness={0.12}
              roughness={0.44}
              clearcoat={0.16}
              clearcoatRoughness={0.34}
              transparent
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Left-Back Brushed Stainless Shell + Copper Collector Lining (keeps +Z spiral open to viewer) */}
          <group ref={leftShellRef}>
            <mesh>
              <cylinderGeometry args={[0.57, 0.57, 1.98, 48, 1, true, Math.PI * 1.15, Math.PI * 0.7]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.68} roughness={0.32} side={THREE.DoubleSide} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.545, 0.545, 1.88, 44, 1, true, Math.PI * 1.18, Math.PI * 0.64]} />
              <meshStandardMaterial color="#C87544" metalness={0.6} roughness={0.38} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[-0.48, 0.96, 0]}>
              <boxGeometry args={[0.04, 0.22, 0.12]} />
              <meshStandardMaterial color="#D97A3E" metalness={0.62} roughness={0.35} />
            </mesh>
          </group>

          {/* Right-Back Brushed Stainless Shell + Carbon Cathode Lining */}
          <group ref={rightShellRef}>
            <mesh>
              <cylinderGeometry args={[0.57, 0.57, 1.98, 48, 1, true, Math.PI * 0.15, Math.PI * 0.7]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.68} roughness={0.32} side={THREE.DoubleSide} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.545, 0.545, 1.88, 44, 1, true, Math.PI * 0.18, Math.PI * 0.64]} />
              <meshStandardMaterial
                color="#272D38"
                bumpMap={sharedTextures.carbon}
                bumpScale={0.015}
                metalness={0.18}
                roughness={0.76}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0.48, 0.96, 0]}>
              <boxGeometry args={[0.04, 0.22, 0.12]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.72} roughness={0.3} />
            </mesh>
          </group>

          {/* Center Perforated Polyolefin Spiral Core (00:03 - 00:04 look) */}
          <group ref={spiralGroupRef}>
            <mesh>
              <cylinderGeometry args={[0.39, 0.39, 1.84, 64]} />
              <meshStandardMaterial
                color="#D5DCE6"
                map={sharedTextures.perforated}
                bumpMap={sharedTextures.perforated}
                bumpScale={0.014}
                metalness={0.1}
                roughness={0.55}
              />
            </mesh>
            <mesh geometry={geometries.spiralCap} position={[0, 0.91, 0]}>
              <meshStandardMaterial color="#94A3B8" metalness={0.35} roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 1.9, 20]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.68} roughness={0.32} />
            </mesh>
          </group>

          {/* Macro Flat Electrode Sheets + Perforated Separator Membrane (00:05 - 00:07 Ion Flow Mode) */}
          <group ref={flowPlatesRef} visible={false}>
            {/* Left Plate: Rough Carbon Coated Copper Anode */}
            <group ref={leftPlateRef}>
              <mesh position={[-0.025, 0, 0]}>
                <boxGeometry args={[0.025, 1.66, 1.1]} />
                <meshStandardMaterial color="#C87544" metalness={0.62} roughness={0.36} />
              </mesh>
              <mesh position={[0.015, 0, 0]}>
                <boxGeometry args={[0.05, 1.56, 1.0]} />
                <meshStandardMaterial
                  color="#1E232B"
                  bumpMap={sharedTextures.carbon}
                  bumpScale={0.028}
                  roughness={0.82}
                  metalness={0.14}
                />
              </mesh>
              <mesh position={[-0.02, 0.94, 0]}>
                <boxGeometry args={[0.024, 0.24, 0.16]} />
                <meshStandardMaterial color="#D97A3E" metalness={0.65} roughness={0.32} />
              </mesh>
            </group>

            {/* Center: Translucent Micro-Perforated Separator Sheet */}
            <mesh ref={membraneRef}>
              <boxGeometry args={[0.022, 1.72, 1.16]} />
              <meshStandardMaterial
                color="#E2E8F0"
                map={sharedTextures.perforated}
                bumpMap={sharedTextures.perforated}
                bumpScale={0.018}
                transparent
                opacity={0.78}
                roughness={0.42}
                metalness={0.08}
              />
            </mesh>

            {/* Right Plate: Rough Carbon Coated Aluminium Cathode */}
            <group ref={rightPlateRef}>
              <mesh position={[0.025, 0, 0]}>
                <boxGeometry args={[0.025, 1.66, 1.1]} />
                <meshStandardMaterial color="#CBD5E1" metalness={0.75} roughness={0.28} />
              </mesh>
              <mesh position={[-0.015, 0, 0]}>
                <boxGeometry args={[0.05, 1.56, 1.0]} />
                <meshStandardMaterial
                  color="#262C36"
                  bumpMap={sharedTextures.carbon}
                  bumpScale={0.028}
                  roughness={0.8}
                  metalness={0.18}
                />
              </mesh>
              <mesh position={[0.02, 0.94, 0]}>
                <boxGeometry args={[0.024, 0.24, 0.16]} />
                <meshStandardMaterial color="#E2E8F0" metalness={0.75} roughness={0.28} />
              </mesh>
            </group>
          </group>

          {/* 20 Glowing Theme-Synced & Cool-Blue Shuttling Ions */}
          {FLOW_IONS.map((ion, idx) => (
            <mesh
              key={ion.id}
              ref={(el) => {
                ionRefs.current[idx] = el;
              }}
              scale={0}
            >
              <sphereGeometry args={[0.044, 16, 16]} />
              <meshStandardMaterial
                color={ion.isAmber ? sw2 : '#60A5FA'}
                emissive={ion.isAmber ? sw2 : '#3B82F6'}
                emissiveIntensity={1.35}
                roughness={0.2}
              />
            </mesh>
          ))}

          {/* Slotted Top Gasket Ring */}
          <mesh ref={ringRef} geometry={geometries.slottedRing} position={[0, 1.03, 0]}>
            <meshStandardMaterial color="#334155" metalness={0.42} roughness={0.44} />
          </mesh>

          {/* Machined Brushed Steel Positive Terminal Cap */}
          <mesh ref={capRef} geometry={geometries.cap} position={[0, 1.05, 0]}>
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.86}
              roughness={0.22}
              clearcoat={0.4}
              clearcoatRoughness={0.18}
            />
          </mesh>

          {/* Machined Stainless Negative Base Cup */}
          <mesh ref={baseRef} geometry={geometries.base} position={[0, -1.07, 0]}>
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.84}
              roughness={0.26}
              clearcoat={0.35}
            />
          </mesh>
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.24}
        scale={4.8}
        blur={3.0}
        far={2.8}
        frames={1}
        resolution={256}
        color="#0f172a"
      />
    </group>
  );
}

export default function BatteryCell3D({ mode = 'closed', isOpen, exploded = false }) {
  const { activeTheme } = useApp();
  const swatches = activeTheme?.swatches || ['#000000', '#1C0F29', '#E57E38'];
  const accentColor = swatches[2] || '#E57E38';
  const resolvedMode =
    mode !== 'closed' ? mode : isOpen || exploded ? 'inside' : 'closed';

  return (
    <ViewportCanvas
      camera={{ position: [0.22, 0.72, 5.25], fov: 36 }}
      fallbackLabel="Loading 3D battery view..."
      eager={true}
      immediate={true}
    >
      <StudioLighting3D sparkleCount={8} sparkleColor={accentColor} sparkleScale={[3.6, 3.0, 3.6]} />
      <CellAssembly mode={resolvedMode} swatches={swatches} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
    </ViewportCanvas>
  );
}
