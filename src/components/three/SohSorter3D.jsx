import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';

const BIN_LAYOUT = [
  { id: 'high', x: -1.8, color: '#22C55E', fillCount: 6 },
  { id: 'mid', x: -0.6, color: '#3B82F6', fillCount: 5 },
  { id: 'low', x: 0.6, color: '#F59E0B', fillCount: 4 },
  { id: 'eol', x: 1.8, color: '#EF4444', fillCount: 3 },
];

const CAMERA_TARGETS = {
  overview: { pos: [0, 2.3, 4.9], target: [0, 0.15, 0] },
  high: { pos: [-1.5, 2.1, 4.2], target: [-1.2, 0.1, 0.2] },
  mid: { pos: [-0.4, 2.1, 4.2], target: [-0.3, 0.1, 0.2] },
  low: { pos: [0.6, 2.1, 4.2], target: [0.5, 0.1, 0.2] },
  eol: { pos: [1.7, 2.1, 4.2], target: [1.3, 0.1, 0.2] },
};

function SorterCamera({ selectedId, controlsRef }) {
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_TARGETS.mid.pos));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_TARGETS.mid.target));
  const animating = useRef(false);

  useEffect(() => {
    const cfg = CAMERA_TARGETS[selectedId] || CAMERA_TARGETS.overview;
    desiredPos.current.set(...cfg.pos);
    desiredTarget.current.set(...cfg.target);
    animating.current = true;
  }, [selectedId]);

  useFrame((state, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const alpha = Math.min(1, delta * 4);
    state.camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();

    if (
      state.camera.position.distanceTo(desiredPos.current) < 0.04 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.04
    ) {
      animating.current = false;
    }
  });

  return null;
}

function PackedCells({ color, count }) {
  return (
    <group>
      {Array.from({ length: count }).map((_, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const cx = (col - 1) * 0.18;
        const cz = (row - 0.5) * 0.22;
        return (
          <mesh key={idx} position={[cx, -0.02, cz]}>
            <cylinderGeometry args={[0.07, 0.07, 0.3, 14]} />
            <meshStandardMaterial color={color} metalness={0.45} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

function SorterLine({ selectedId }) {
  const routingCellRef = useRef(null);
  const laserRef = useRef(null);
  const activeBinXRef = useRef(-0.6);
  const activeColorRef = useRef('#3B82F6');

  useEffect(() => {
    const found = BIN_LAYOUT.find((b) => b.id === selectedId) || BIN_LAYOUT[1];
    activeBinXRef.current = found.x;
    activeColorRef.current = found.color;
  }, [selectedId]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const cycle = (t * 0.35) % 1;

    // Routing cell path:
    // 0.00 - 0.32: move along feed belt at z = -1.05 from x = -2.2 to x = 0 (probe station)
    // 0.32 - 0.50: pause under SOH capacity scanner
    // 0.50 - 0.85: glide out along diverter rail toward selected bin x & z = 0.55
    // 0.85 - 1.00: drop gently into the selected bin
    if (routingCellRef.current) {
      const targetX = activeBinXRef.current;
      if (cycle < 0.32) {
        const p = cycle / 0.32;
        routingCellRef.current.position.set(-2.2 + p * 2.2, 0.62, -1.05);
      } else if (cycle < 0.5) {
        routingCellRef.current.position.set(0, 0.62, -1.05);
      } else if (cycle < 0.85) {
        const p = (cycle - 0.5) / 0.35;
        const smooth = p * p * (3 - 2 * p);
        routingCellRef.current.position.set(
          THREE.MathUtils.lerp(0, targetX, smooth),
          0.62,
          THREE.MathUtils.lerp(-1.05, 0.55, smooth)
        );
      } else {
        const p = (cycle - 0.85) / 0.15;
        routingCellRef.current.position.set(targetX, 0.62 - p * 0.52, 0.55);
      }
    }

    if (laserRef.current) {
      const scanning = cycle >= 0.3 && cycle <= 0.52;
      laserRef.current.visible = scanning;
      laserRef.current.scale.y = 0.85 + Math.sin(t * 20) * 0.15;
    }
  });

  const activeBin = BIN_LAYOUT.find((b) => b.id === selectedId) || BIN_LAYOUT[1];

  return (
    <group>
      {/* Clean Factory Floor Base */}
      <mesh position={[0, -0.58, -0.1]}>
        <boxGeometry args={[5.6, 0.14, 3.3]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>

      {/* Incoming Feed Belt (back row, z = -1.05) */}
      <mesh position={[-0.75, 0.4, -1.05]}>
        <boxGeometry args={[3.4, 0.12, 0.65]} />
        <meshStandardMaterial color="#334155" metalness={0.4} roughness={0.5} />
      </mesh>

      {/* Overhead Diverter Gantry Rail */}
      <mesh position={[0, 1.18, -0.25]}>
        <boxGeometry args={[4.4, 0.1, 0.14]} />
        <meshStandardMaterial color="#64748B" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* SOH Testing Scanner Arch (x = 0, z = -1.05) */}
      <group position={[0, 0.85, -1.05]}>
        <mesh position={[-0.32, -0.05, 0]}>
          <boxGeometry args={[0.1, 0.8, 0.12]} />
          <meshStandardMaterial color="#64748B" metalness={0.6} />
        </mesh>
        <mesh position={[0.32, -0.05, 0]}>
          <boxGeometry args={[0.1, 0.8, 0.12]} />
          <meshStandardMaterial color="#64748B" metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.8, 0.16, 0.42]} />
          <meshStandardMaterial
            color={activeBin.color}
            emissive={activeBin.color}
            emissiveIntensity={0.35}
          />
        </mesh>
        {/* Optical Probe Laser */}
        <mesh ref={laserRef} position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.025, 0.16, 0.48, 16]} />
          <meshStandardMaterial
            color={activeBin.color}
            emissive={activeBin.color}
            emissiveIntensity={0.9}
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>

      {/* Live Routed Battery Cell */}
      <mesh ref={routingCellRef} position={[-2.2, 0.62, -1.05]}>
        <cylinderGeometry args={[0.11, 0.11, 0.34, 20]} />
        <meshStandardMaterial
          color={activeBin.color}
          emissive={activeBin.color}
          emissiveIntensity={0.35}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {/* 4 SOH Sorting Bins (front row, z = 0.55) */}
      {BIN_LAYOUT.map((bin) => {
        const isActive = bin.id === selectedId;
        const isShred = bin.id === 'eol';
        return (
          <group key={bin.id} position={[bin.x, isActive ? -0.14 : -0.22, 0.55]}>
            {/* Bin Body or Shred Chute */}
            <mesh>
              {isShred ? (
                <cylinderGeometry args={[0.42, 0.24, 0.56, 20]} />
              ) : (
                <boxGeometry args={[0.86, 0.52, 0.82]} />
              )}
              <meshStandardMaterial
                color={isActive ? bin.color : '#334155'}
                transparent
                opacity={isActive ? 0.34 : 0.65}
                roughness={0.35}
                metalness={0.3}
              />
            </mesh>

            {/* Glowing Rim Indicator */}
            <mesh position={[0, 0.27, 0]} rotation={isShred ? [Math.PI / 2, 0, 0] : [0, 0, 0]}>
              {isShred ? (
                <torusGeometry args={[0.42, 0.03, 10, 28]} />
              ) : (
                <boxGeometry args={[0.9, 0.05, 0.86]} />
              )}
              <meshStandardMaterial
                color={bin.color}
                emissive={bin.color}
                emissiveIntensity={isActive ? 0.7 : 0.15}
              />
            </mesh>

            {/* Matched Sorted Cells Inside Container */}
            <PackedCells color={bin.color} count={bin.fillCount} />
          </group>
        );
      })}
    </group>
  );
}

export default function SohSorter3D({ selectedId = 'mid' }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_TARGETS.mid.pos, fov: 42 }}
      fallbackLabel="Loading 3D SOH sorting station..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 8, 6]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#BAE6FD" />
      <SorterLine selectedId={selectedId} />
      <SorterCamera selectedId={selectedId} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        minDistance={2.6}
        maxDistance={8.5}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
