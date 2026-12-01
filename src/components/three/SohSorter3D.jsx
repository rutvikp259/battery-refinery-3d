import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const BIN_LAYOUT = [
  { id: 'high', x: -1.8, color: '#22C55E', fillCount: 6 },
  { id: 'mid', x: -0.6, color: '#3B82F6', fillCount: 5 },
  { id: 'low', x: 0.6, color: '#F59E0B', fillCount: 4 },
  { id: 'eol', x: 1.8, color: '#EF4444', fillCount: 3 },
];

const CAMERA_TARGETS = {
  overview: { pos: [0, 2.35, 5.0], target: [0, 0.1, 0.05] },
  high: { pos: [-0.75, 2.25, 4.75], target: [-0.55, 0.1, 0.1] },
  mid: { pos: [-0.25, 2.25, 4.75], target: [-0.15, 0.1, 0.1] },
  low: { pos: [0.25, 2.25, 4.75], target: [0.15, 0.1, 0.1] },
  eol: { pos: [0.75, 2.25, 4.75], target: [0.55, 0.1, 0.1] },
};

function createShredChuteGeometry() {
  const pts = [
    new THREE.Vector2(0.22, -0.28),
    new THREE.Vector2(0.42, 0.26),
    new THREE.Vector2(0.45, 0.28),
    new THREE.Vector2(0.39, 0.28),
    new THREE.Vector2(0.2, -0.26),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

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

  useEffect(() => {
    const controls = controlsRef?.current;
    if (!controls) return undefined;
    const cancel = () => {
      animating.current = false;
    };
    controls.addEventListener('start', cancel);
    return () => controls.removeEventListener('start', cancel);
  }, [controlsRef]);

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
          <group key={idx} position={[cx, -0.02, cz]}>
            <mesh>
              <cylinderGeometry args={[0.07, 0.07, 0.3, 18]} />
              <meshPhysicalMaterial
                color={color}
                metalness={0.78}
                roughness={0.22}
                clearcoat={0.7}
              />
            </mesh>
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.03, 0.04, 0.025, 14]} />
              <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.1} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function SorterLine({ selectedId }) {
  const routingCellRef = useRef(null);
  const trolleyRef = useRef(null);
  const laserRef = useRef(null);
  const activeBinXRef = useRef(-0.6);

  const chuteGeo = useMemo(() => createShredChuteGeometry(), []);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => chuteGeo.dispose();
  }, [chuteGeo]);

  useEffect(() => {
    const found = BIN_LAYOUT.find((b) => b.id === selectedId) || BIN_LAYOUT[1];
    activeBinXRef.current = found.x;
  }, [selectedId]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const cycle = (t * 0.35) % 1;

    if (routingCellRef.current) {
      const targetX = activeBinXRef.current;
      let cellX = 0;
      if (cycle < 0.32) {
        const p = cycle / 0.32;
        cellX = -2.2 + p * 2.2;
        routingCellRef.current.position.set(cellX, 0.62, -1.05);
      } else if (cycle < 0.5) {
        cellX = 0;
        routingCellRef.current.position.set(0, 0.62, -1.05);
      } else if (cycle < 0.85) {
        const p = (cycle - 0.5) / 0.35;
        const smooth = p * p * (3 - 2 * p);
        cellX = THREE.MathUtils.lerp(0, targetX, smooth);
        routingCellRef.current.position.set(
          cellX,
          0.62,
          THREE.MathUtils.lerp(-1.05, 0.55, smooth)
        );
      } else {
        const p = (cycle - 0.85) / 0.15;
        cellX = targetX;
        routingCellRef.current.position.set(targetX, 0.62 - p * 0.52, 0.55);
      }

      if (trolleyRef.current) {
        trolleyRef.current.position.x = cycle >= 0.5 ? cellX : 0;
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
      {/* Brushed Steel Floor Deck */}
      <RoundedBox args={[5.7, 0.16, 3.35]} radius={0.04} smoothness={3} position={[0, -0.58, -0.1]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.82} roughness={0.32} clearcoat={0.35} />
      </RoundedBox>

      {/* Conveyor Feed Track + Steel Support Stanchions */}
      <RoundedBox args={[3.45, 0.13, 0.68]} radius={0.03} smoothness={3} position={[-0.75, 0.4, -1.05]}>
        <meshPhysicalMaterial color="#334155" metalness={0.8} roughness={0.28} />
      </RoundedBox>
      {[-2.25, -0.75, 0.75].map((lx, idx) => (
        <RoundedBox key={idx} args={[0.1, 0.9, 0.12]} radius={0.02} smoothness={2} position={[lx, -0.08, -1.05]}>
          <meshPhysicalMaterial color="#475569" metalness={0.85} roughness={0.26} />
        </RoundedBox>
      ))}

      {/* Overhead Aluminum Extrusion Gantry Beam, 4 Grounded Columns & Moving Servo Carriage */}
      {[-2.18, 2.18].map((gx) =>
        [-0.3, -0.2].map((gz, ci) => (
          <RoundedBox key={`${gx}-${ci}`} args={[0.09, 1.72, 0.09]} radius={0.02} smoothness={2} position={[gx, 0.34, gz]}>
            <meshPhysicalMaterial color="#64748B" metalness={0.9} roughness={0.22} />
          </RoundedBox>
        ))
      )}
      <RoundedBox args={[4.5, 0.11, 0.16]} radius={0.025} smoothness={3} position={[0, 1.18, -0.25]}>
        <meshPhysicalMaterial color="#94A3B8" metalness={0.92} roughness={0.18} clearcoat={0.6} />
      </RoundedBox>
      <group ref={trolleyRef} position={[0, 1.16, -0.25]}>
        <RoundedBox args={[0.32, 0.18, 0.24]} radius={0.03} smoothness={3}>
          <meshPhysicalMaterial color="#E57E38" metalness={0.88} roughness={0.2} clearcoat={0.7} />
        </RoundedBox>
        {/* Vertical Z-Axis Telescoping Mast Reaching Down to Cell Track */}
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.48, 12]} />
          <meshPhysicalMaterial color="#E2E8F0" metalness={0.94} roughness={0.14} />
        </mesh>
      </group>

      {/* SOH Testing Scanner Arch (x = 0, z = -1.05) */}
      <group position={[0, 0.85, -1.05]}>
        <RoundedBox args={[0.1, 0.82, 0.12]} radius={0.02} smoothness={2} position={[-0.32, -0.05, 0]}>
          <meshPhysicalMaterial color="#64748B" metalness={0.9} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[0.1, 0.82, 0.12]} radius={0.02} smoothness={2} position={[0.32, -0.05, 0]}>
          <meshPhysicalMaterial color="#64748B" metalness={0.9} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[0.82, 0.16, 0.44]} radius={0.03} smoothness={3} position={[0, 0.34, 0]}>
          <meshPhysicalMaterial
            color={activeBin.color}
            emissive={activeBin.color}
            emissiveIntensity={0.45}
            metalness={0.7}
            roughness={0.22}
          />
        </RoundedBox>
        {/* Optical Probe Laser Cone */}
        <mesh ref={laserRef} position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.02, 0.17, 0.48, 20]} />
          <meshStandardMaterial
            color={activeBin.color}
            emissive={activeBin.color}
            emissiveIntensity={1.0}
            transparent
            opacity={0.48}
          />
        </mesh>
      </group>

      {/* Live Routed Metallic Cell */}
      <group ref={routingCellRef} position={[-2.2, 0.62, -1.05]}>
        <mesh>
          <cylinderGeometry args={[0.11, 0.11, 0.34, 24]} />
          <meshPhysicalMaterial
            color={activeBin.color}
            emissive={activeBin.color}
            emissiveIntensity={0.4}
            metalness={0.82}
            roughness={0.18}
            clearcoat={0.85}
          />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 0.03, 18]} />
          <meshPhysicalMaterial color="#F8FAFC" metalness={0.98} roughness={0.08} />
        </mesh>
      </group>

      {/* 4 Grounded Chamfered SOH Bins + Conical Shred Chute */}
      {BIN_LAYOUT.map((bin) => {
        const isActive = bin.id === selectedId;
        const isShred = bin.id === 'eol';
        return (
          <group key={bin.id} position={[bin.x, -0.24, 0.55]}>
            {isShred ? (
              <mesh geometry={chuteGeo}>
                <meshPhysicalMaterial
                  color={isActive ? bin.color : '#475569'}
                  metalness={0.88}
                  roughness={0.24}
                  clearcoat={0.5}
                />
              </mesh>
            ) : (
              <RoundedBox args={[0.86, 0.52, 0.82]} radius={0.04} smoothness={4}>
                <meshPhysicalMaterial
                  color={isActive ? bin.color : '#334155'}
                  roughness={0.14}
                  metalness={0.22}
                  clearcoat={0.85}
                  transparent
                  opacity={isActive ? 0.38 : 0.62}
                />
              </RoundedBox>
            )}

            {/* Beveled Glowing Rim Collar */}
            {isShred ? (
              <mesh position={[0, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.42, 0.032, 14, 32]} />
                <meshStandardMaterial
                  color={bin.color}
                  emissive={bin.color}
                  emissiveIntensity={isActive ? 0.85 : 0.2}
                />
              </mesh>
            ) : (
              <RoundedBox args={[0.9, 0.05, 0.86]} radius={0.015} smoothness={2} position={[0, 0.27, 0]}>
                <meshStandardMaterial
                  color={bin.color}
                  emissive={bin.color}
                  emissiveIntensity={isActive ? 0.85 : 0.2}
                />
              </RoundedBox>
            )}

            {isShred ? (
              <group position={[0, -0.06, 0]}>
                {[-0.14, 0.04, 0.16].map((sx, idx) => (
                  <RoundedBox
                    key={idx}
                    args={[0.16, 0.08, 0.14]}
                    radius={0.01}
                    smoothness={2}
                    position={[sx, idx * 0.04, (idx - 1) * 0.09]}
                    rotation={[0.4 + idx * 0.6, idx * 0.8, 0.3]}
                  >
                    <meshPhysicalMaterial color={bin.color} metalness={0.78} roughness={0.28} />
                  </RoundedBox>
                ))}
              </group>
            ) : (
              <PackedCells color={bin.color} count={bin.fillCount} />
            )}
          </group>
        );
      })}

      <ContactShadows
        position={[0, -0.68, -0.1]}
        opacity={0.44}
        scale={8}
        blur={2.2}
        far={2.6}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function SohSorter3D({ selectedId = 'mid' }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_TARGETS.mid.pos, fov: 40 }}
      fallbackLabel="Loading 3D SOH sorting station..."
    >
      <StudioLighting3D sparkleCount={12} sparkleColor="#E57E38" sparkleScale={[5.6, 2.4, 3.4]} />
      <SorterLine selectedId={selectedId} />
      <SorterCamera selectedId={selectedId} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        target={CAMERA_TARGETS.mid.target}
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.6}
        maxDistance={8.5}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
