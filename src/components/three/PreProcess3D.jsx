import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const CAMERA_TARGETS = {
  0: { pos: [-0.8, 2.35, 5.45], target: [-0.45, 0.14, 0] },
  1: { pos: [-0.4, 2.25, 5.2], target: [-0.25, 0.14, 0] },
  2: { pos: [0.0, 2.25, 5.2], target: [0.0, 0.14, 0] },
  3: { pos: [0.45, 2.25, 5.2], target: [0.25, 0.18, 0] },
  4: { pos: [0.85, 2.35, 5.45], target: [0.5, 0.14, 0] },
};

const SHREDDER_BLADES = [-0.28, -0.14, 0, 0.14, 0.28];

function createCycloneHopperGeometry() {
  const pts = [
    new THREE.Vector2(0.08, -0.26),
    new THREE.Vector2(0.22, -0.26),
    new THREE.Vector2(0.4, 0.16),
    new THREE.Vector2(0.44, 0.24),
    new THREE.Vector2(0.39, 0.24),
    new THREE.Vector2(0.2, -0.22),
    new THREE.Vector2(0.08, -0.22),
  ];
  return new THREE.LatheGeometry(pts, 36);
}

function createVaporHoodGeometry() {
  const pts = [
    new THREE.Vector2(0.38, -0.12),
    new THREE.Vector2(0.24, 0.08),
    new THREE.Vector2(0.24, 0.24),
    new THREE.Vector2(0.2, 0.24),
    new THREE.Vector2(0.2, 0.08),
    new THREE.Vector2(0.33, -0.12),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

function ConveyorCamera({ activeIndex, controlsRef }) {
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_TARGETS[0].pos));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_TARGETS[0].target));
  const animating = useRef(false);

  useEffect(() => {
    const cfg = CAMERA_TARGETS[activeIndex] || CAMERA_TARGETS[0];
    desiredPos.current.set(...cfg.pos);
    desiredTarget.current.set(...cfg.target);
    animating.current = true;
  }, [activeIndex]);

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
    const alpha = Math.min(1, delta * 4.5);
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

function ShredderAndLine({ activeIndex }) {
  const rollerARef = useRef(null);
  const rollerBRef = useRef(null);
  const movingPackRef = useRef(null);
  const armRef = useRef(null);
  const powderDropsRef = useRef([]);
  const reducedMotion = usePrefersReducedMotion();

  const hopperGeo = useMemo(() => createCycloneHopperGeometry(), []);
  const hoodGeo = useMemo(() => createVaporHoodGeometry(), []);

  useEffect(() => {
    return () => {
      hopperGeo.dispose();
      hoodGeo.dispose();
    };
  }, [hopperGeo, hoodGeo]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (rollerARef.current) rollerARef.current.rotation.z -= delta * 3.5;
    if (rollerBRef.current) rollerBRef.current.rotation.z += delta * 3.5;

    if (armRef.current) {
      armRef.current.position.y = -0.04 + Math.sin(t * 2.4) * 0.08;
    }

    if (movingPackRef.current) {
      const cycle = (t * 0.32) % 1;
      movingPackRef.current.position.x = -2.3 + cycle * 3.2;
    }

    powderDropsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const drop = (t * 1.45 + idx * 0.33) % 1;
      mesh.position.set(
        (idx - 1) * 0.07 + Math.sin(t * 3.8 + idx) * 0.02,
        0.34 - drop * 0.42,
        ((idx % 2) - 0.5) * 0.06
      );
      mesh.scale.setScalar(0.65 + Math.sin(drop * Math.PI) * 0.35);
    });
  });

  return (
    <group>
      {/* Brushed Industrial Plant Deck */}
      <RoundedBox args={[6.6, 0.16, 2.6]} radius={0.04} smoothness={3} position={[0, -0.58, 0]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.78} roughness={0.34} clearcoat={0.3} />
      </RoundedBox>

      {/* Conveyor Steel Rail & Belt Bed */}
      <RoundedBox args={[5.35, 0.14, 0.88]} radius={0.03} smoothness={3} position={[-0.2, -0.18, 0]}>
        <meshPhysicalMaterial color="#334155" metalness={0.82} roughness={0.28} />
      </RoundedBox>
      <RoundedBox args={[5.3, 0.04, 0.72]} radius={0.01} smoothness={2} position={[-0.2, -0.09, 0]}>
        <meshStandardMaterial color="#0F172A" roughness={0.78} metalness={0.2} />
      </RoundedBox>

      {/* Moving Metallic Battery Pack */}
      <RoundedBox
        ref={movingPackRef}
        args={[0.38, 0.22, 0.42]}
        radius={0.03}
        smoothness={3}
        position={[-2.1, 0.04, 0]}
      >
        <meshPhysicalMaterial color="#3B82F6" metalness={0.82} roughness={0.2} clearcoat={0.75} />
      </RoundedBox>

      {/* 1. Optical-Glass Discharge Tank (x = -2.1) */}
      <group position={[-2.1, 0.26, 0]}>
        <RoundedBox args={[0.74, 0.58, 0.96]} radius={0.04} smoothness={3}>
          <meshPhysicalMaterial
            color={activeIndex === 0 ? '#E57E38' : '#64748B'}
            roughness={0.08}
            metalness={0.1}
            clearcoat={1}
            ior={1.48}
            transparent
            opacity={0.42}
          />
        </RoundedBox>
        <RoundedBox args={[0.78, 0.08, 1.0]} radius={0.02} smoothness={2} position={[0, 0.3, 0]}>
          <meshPhysicalMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
        </RoundedBox>
      </group>

      {/* 2. SOH Diagnostic Gantry (x = -1.05) */}
      <group position={[-1.05, 0.35, 0]}>
        <RoundedBox args={[0.14, 0.86, 0.14]} radius={0.02} smoothness={2} position={[0, 0, -0.44]}>
          <meshPhysicalMaterial color="#64748B" metalness={0.9} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.86, 0.14]} radius={0.02} smoothness={2} position={[0, 0, 0.44]}>
          <meshPhysicalMaterial color="#64748B" metalness={0.9} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.16, 1.04]} radius={0.03} smoothness={3} position={[0, 0.42, 0]}>
          <meshPhysicalMaterial
            color={activeIndex === 1 ? '#22C55E' : '#475569'}
            emissive={activeIndex === 1 ? '#16A34A' : '#000000'}
            emissiveIntensity={activeIndex === 1 ? 0.55 : 0}
            metalness={0.75}
            roughness={0.22}
          />
        </RoundedBox>
      </group>

      {/* 3. Servo Dismantling Actuator (x = 0) */}
      <group position={[0, 0.28, 0]}>
        <RoundedBox args={[0.72, 0.72, 0.14]} radius={0.03} smoothness={3} position={[0, 0.25, -0.52]}>
          <meshPhysicalMaterial
            color={activeIndex === 2 ? '#38BDF8' : '#475569'}
            metalness={0.85}
            roughness={0.22}
          />
        </RoundedBox>
        <group ref={armRef} position={[0, -0.05, 0]}>
          <RoundedBox args={[0.24, 0.22, 0.56]} radius={0.03} smoothness={3} position={[0, 0.48, -0.14]}>
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.14} />
          </RoundedBox>
          {/* Twin Servo Gripper Jaws */}
          {[-0.08, 0.08].map((jx, idx) => (
            <RoundedBox key={idx} args={[0.045, 0.26, 0.07]} radius={0.01} smoothness={2} position={[jx, 0.28, 0.06]}>
              <meshPhysicalMaterial color="#E57E38" metalness={0.82} roughness={0.22} />
            </RoundedBox>
          ))}
        </group>
      </group>

      {/* 4. Inert Nitrogen Twin-Shaft Shredder Chamber (x = 1.05) */}
      <group position={[1.05, 0.32, 0]}>
        <RoundedBox args={[0.94, 0.88, 1.06]} radius={0.04} smoothness={4}>
          <meshPhysicalMaterial
            color={activeIndex === 3 ? '#EF4444' : '#94A3B8'}
            roughness={0.08}
            metalness={0.12}
            clearcoat={1}
            ior={1.5}
            transparent
            opacity={0.28}
          />
        </RoundedBox>
        {/* Flanged Overhead Vapor Recovery Hood */}
        <mesh geometry={hoodGeo} position={[0, 0.55, 0]}>
          <meshPhysicalMaterial color="#64748B" metalness={0.92} roughness={0.22} clearcoat={0.5} />
        </mesh>
        {/* Twin Toothed Shredder Shafts */}
        <group ref={rollerARef} position={[-0.17, -0.04, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.78, 16]} />
            <meshPhysicalMaterial color="#94A3B8" metalness={0.95} roughness={0.18} />
          </mesh>
          {SHREDDER_BLADES.map((zPos, idx) => (
            <group key={idx} position={[0, 0, zPos]} rotation={[0, 0, idx * 0.4]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.175, 0.175, 0.055, 6]} />
                <meshPhysicalMaterial color="#E2E8F0" metalness={0.96} roughness={0.14} />
              </mesh>
              <RoundedBox args={[0.38, 0.06, 0.04]} radius={0.01} smoothness={2}>
                <meshPhysicalMaterial color="#CBD5E1" metalness={0.96} roughness={0.14} />
              </RoundedBox>
            </group>
          ))}
        </group>
        <group ref={rollerBRef} position={[0.17, -0.04, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.78, 16]} />
            <meshPhysicalMaterial color="#64748B" metalness={0.95} roughness={0.18} />
          </mesh>
          {SHREDDER_BLADES.map((zPos, idx) => (
            <group key={idx} position={[0, 0, zPos]} rotation={[0, 0, idx * 0.4 + 0.5]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.175, 0.175, 0.055, 6]} />
                <meshPhysicalMaterial color="#CBD5E1" metalness={0.96} roughness={0.14} />
              </mesh>
              <RoundedBox args={[0.38, 0.06, 0.04]} radius={0.01} smoothness={2}>
                <meshPhysicalMaterial color="#94A3B8" metalness={0.96} roughness={0.14} />
              </RoundedBox>
            </group>
          ))}
        </group>
      </group>

      {/* 5. Cyclone Sieve & Black Mass Hopper (x = 2.15) */}
      <group position={[2.15, 0.15, 0]}>
        <RoundedBox
          args={[0.8, 0.06, 0.88]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.38, 0]}
          rotation={[0, 0, -0.15]}
        >
          <meshPhysicalMaterial color="#E2E8F0" metalness={0.9} roughness={0.2} />
        </RoundedBox>
        {[0, 1, 2].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              powderDropsRef.current[idx] = el;
            }}
            position={[(idx - 1) * 0.07, 0.18, 0]}
          >
            <sphereGeometry args={[0.068, 12, 12]} />
            <meshStandardMaterial color="#18181B" roughness={0.85} metalness={0.2} />
          </mesh>
        ))}
        {/* Discharge Chute Connecting Sieve to Copper Recovery Bin */}
        <RoundedBox args={[0.42, 0.05, 0.24]} radius={0.01} smoothness={2} position={[0.46, 0.04, 0]} rotation={[0, 0, -0.48]}>
          <meshPhysicalMaterial color="#94A3B8" metalness={0.9} roughness={0.22} />
        </RoundedBox>
        <mesh geometry={hopperGeo} position={[0, -0.18, 0]}>
          <meshPhysicalMaterial
            color={activeIndex === 4 ? '#E57E38' : '#64748B'}
            metalness={0.9}
            roughness={0.22}
            clearcoat={0.6}
          />
        </mesh>
        <RoundedBox
          args={[0.4, 0.32, 0.4]}
          radius={0.03}
          smoothness={3}
          position={[0.56, -0.32, 0.56]}
        >
          <meshPhysicalMaterial color="#D97A3E" metalness={0.94} roughness={0.18} clearcoat={0.7} />
        </RoundedBox>
      </group>

      <ContactShadows
        position={[0, -0.68, 0]}
        opacity={0.45}
        scale={9}
        blur={2.2}
        far={2.5}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function PreProcess3D({ activeIndex = 0 }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_TARGETS[0].pos, fov: 42 }}
      fallbackLabel="Loading 3D shredding & black mass line..."
    >
      <StudioLighting3D sparkleCount={12} sparkleColor="#E57E38" sparkleScale={[6.5, 2.4, 3.0]} />
      <ShredderAndLine activeIndex={activeIndex} />
      <ConveyorCamera activeIndex={activeIndex} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        target={CAMERA_TARGETS[0].target}
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.2}
        maxDistance={8}
        maxPolarAngle={Math.PI / 2.1}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
