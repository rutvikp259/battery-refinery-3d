import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';

const CAMERA_STOPS = {
  overview: { pos: [0, 3.2, 6.4], target: [0, 0.35, 0] },
  testing: { pos: [-2.1, 1.9, 3.2], target: [-2.1, 0.5, 0] },
  fume: { pos: [0, 2.0, 3.3], target: [0, 0.85, -0.3] },
  radiation: { pos: [2.2, 1.9, 3.2], target: [2.1, 0.65, 0] },
};

function CameraRig({ activeStop, controlsRef }) {
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_STOPS.overview.pos));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_STOPS.overview.target));
  const animatingRef = useRef(false);

  useEffect(() => {
    const stop = CAMERA_STOPS[activeStop] || CAMERA_STOPS.overview;
    desiredPos.current.set(...stop.pos);
    desiredTarget.current.set(...stop.target);
    animatingRef.current = true;
  }, [activeStop]);

  useFrame((state, delta) => {
    if (!animatingRef.current || !controlsRef.current) return;

    const alpha = Math.min(1, delta * 4.2);
    state.camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();

    if (
      state.camera.position.distanceTo(desiredPos.current) < 0.04 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.04
    ) {
      animatingRef.current = false;
    }
  });

  return null;
}

function LabEquipment({ activeStop }) {
  const laserRef = useRef(null);
  const scanBarRef = useRef(null);
  const fumeParticleRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Station 1: Sweeping XRF/ICP elemental laser beam over sample vials
    if (laserRef.current) {
      laserRef.current.position.x = 0.35 + Math.sin(t * 2.4) * 0.22;
    }

    // Station 2: Rising vapor/fume particles inside ventilated hood
    fumeParticleRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cycle = ((t * 0.55 + idx * 0.25) % 1);
      mesh.position.y = 0.55 + cycle * 1.15;
      mesh.position.x = Math.sin(t * 2 + idx) * 0.12;
      mesh.scale.setScalar(0.6 + (1 - cycle) * 0.6);
    });

    // Station 3: Vertical radiation scanner sweep plane
    if (scanBarRef.current) {
      scanBarRef.current.position.y = 0.3 + ((Math.sin(t * 2.2) + 1) * 0.5) * 0.95;
    }
  });

  return (
    <group>
      {/* Clean Lab Floor Grid Pad */}
      <mesh position={[0, -0.52, 0]} receiveShadow>
        <boxGeometry args={[7.4, 0.14, 3.6]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} metalness={0.2} />
      </mesh>

      {/* Subtle Active Highlight Floor Pad */}
      <mesh position={[0, -0.44, 0]}>
        <boxGeometry args={[7.1, 0.02, 3.3]} />
        <meshStandardMaterial color="#0F172A" roughness={0.8} />
      </mesh>

      {/* ─── STATION 1 (LEFT): Analytical Testing Bench (XRF / ICP-OES Assay) ─── */}
      <group position={[-2.1, 0, 0]}>
        {/* Lab Bench Table */}
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.65, 0.72, 1.3]} />
          <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.35} />
        </mesh>
        {/* Benchtop Surface */}
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[1.72, 0.06, 1.36]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.2} />
        </mesh>
        {/* Elemental Analyzer Unit */}
        <mesh position={[-0.25, 0.62, -0.22]}>
          <boxGeometry args={[0.85, 0.62, 0.58]} />
          <meshStandardMaterial
            color={activeStop === 'testing' ? '#3B82F6' : '#475569'}
            roughness={0.3}
            metalness={0.45}
          />
        </mesh>
        {/* Digital Screen on Analyzer */}
        <mesh position={[-0.25, 0.68, 0.08]}>
          <boxGeometry args={[0.56, 0.3, 0.02]} />
          <meshStandardMaterial color="#B9F12F" emissive="#B9F12F" emissiveIntensity={0.45} />
        </mesh>
        {/* Black Mass Sample Vials */}
        {[-0.25, 0, 0.25].map((xOffset, i) => (
          <mesh key={i} position={[0.35 + xOffset * 0.5, 0.41, 0.22]}>
            <cylinderGeometry args={[0.07, 0.07, 0.2, 18]} />
            <meshStandardMaterial color="#18181B" roughness={0.4} metalness={0.2} />
          </mesh>
        ))}
        {/* Sweeping Assay Laser */}
        <mesh ref={laserRef} position={[0.35, 0.55, 0.22]}>
          <boxGeometry args={[0.03, 0.22, 0.35]} />
          <meshStandardMaterial color="#B9F12F" emissive="#B9F12F" emissiveIntensity={0.9} transparent opacity={0.85} />
        </mesh>
      </group>

      {/* ─── STATION 2 (CENTER): Ventilated Fume Hood & Wet Chemistry Prep ─── */}
      <group position={[0, 0, -0.2]}>
        {/* Lower Cabinet */}
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.7, 0.72, 1.25]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} metalness={0.3} />
        </mesh>
        {/* Back & Side Enclosure */}
        <mesh position={[0, 0.92, -0.54]}>
          <boxGeometry args={[1.7, 1.35, 0.12]} />
          <meshStandardMaterial color="#334155" roughness={0.45} />
        </mesh>
        <mesh position={[-0.8, 0.92, 0]}>
          <boxGeometry args={[0.1, 1.35, 1.2]} />
          <meshStandardMaterial color="#475569" roughness={0.45} />
        </mesh>
        <mesh position={[0.8, 0.92, 0]}>
          <boxGeometry args={[0.1, 1.35, 1.2]} />
          <meshStandardMaterial color="#475569" roughness={0.45} />
        </mesh>
        {/* Top Exhaust Hood + Scrubber Duct */}
        <mesh position={[0, 1.66, 0]}>
          <boxGeometry args={[1.75, 0.18, 1.28]} />
          <meshStandardMaterial
            color={activeStop === 'fume' ? '#E89B3C' : '#64748B'}
            roughness={0.35}
            metalness={0.4}
          />
        </mesh>
        <mesh position={[0, 2.02, -0.15]}>
          <cylinderGeometry args={[0.24, 0.28, 0.58, 24]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Clear Glass Sash Front */}
        <mesh position={[0, 0.95, 0.56]}>
          <boxGeometry args={[1.5, 1.05, 0.04]} />
          <meshStandardMaterial color="#BAE6FD" transparent opacity={0.22} roughness={0.1} />
        </mesh>
        {/* Reacting Beakers inside Fume Hood */}
        <mesh position={[-0.3, 0.45, 0.05]}>
          <cylinderGeometry args={[0.14, 0.16, 0.36, 20]} />
          <meshStandardMaterial color="#3B82F6" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0.28, 0.45, 0.05]}>
          <cylinderGeometry args={[0.14, 0.16, 0.36, 20]} />
          <meshStandardMaterial color="#F5B69E" transparent opacity={0.85} />
        </mesh>
        {/* Animated Vapor Extraction Particles */}
        {[0, 1, 2, 3].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              fumeParticleRefs.current[idx] = el;
            }}
            position={[0, 0.6 + idx * 0.2, 0.05]}
          >
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color="#E2E8F0" transparent opacity={0.55} />
          </mesh>
        ))}
      </group>

      {/* ─── STATION 3 (RIGHT): Radiation & Hazard Screening Portal ─── */}
      <group position={[2.1, 0, 0]}>
        {/* Conveyor / Screening Base */}
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[1.55, 0.56, 1.3]} />
          <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.35} />
        </mesh>
        {/* Arch Pillars */}
        <mesh position={[-0.58, 0.68, 0]}>
          <boxGeometry args={[0.16, 1.25, 0.35]} />
          <meshStandardMaterial
            color={activeStop === 'radiation' ? '#E89B3C' : '#64748B'}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0.58, 0.68, 0]}>
          <boxGeometry args={[0.16, 1.25, 0.35]} />
          <meshStandardMaterial
            color={activeStop === 'radiation' ? '#E89B3C' : '#64748B'}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
        {/* Arch Top Bridge */}
        <mesh position={[0, 1.32, 0]}>
          <boxGeometry args={[1.32, 0.2, 0.4]} />
          <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* Battery Pack Under Screening */}
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.68, 0.32, 0.72]} />
          <meshStandardMaterial color="#0F172A" metalness={0.4} roughness={0.4} />
        </mesh>
        {/* Animated Radiation Scan Plane */}
        <mesh ref={scanBarRef} position={[0, 0.7, 0]}>
          <boxGeometry args={[0.98, 0.04, 0.82]} />
          <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.85} transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
}

export default function LabScene3D({ activeStop = 'overview' }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_STOPS.overview.pos, fov: 44 }}
      fallbackLabel="Loading 3D testing & radiation labs..."
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 6]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-5, 4, -4]} intensity={0.75} color="#BAE6FD" />
      <LabEquipment activeStop={activeStop} />
      <CameraRig activeStop={activeStop} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        minDistance={2.4}
        maxDistance={9}
        maxPolarAngle={Math.PI / 2.1}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
