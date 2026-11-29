import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';

const CAMERA_TARGETS = {
  0: { pos: [-2.4, 2.0, 3.6], target: [-2.1, 0.35, 0] },
  1: { pos: [-1.1, 2.0, 3.5], target: [-1.05, 0.35, 0] },
  2: { pos: [0.0, 2.0, 3.5], target: [0.0, 0.35, 0] },
  3: { pos: [1.1, 2.1, 3.5], target: [1.05, 0.45, 0] },
  4: { pos: [2.3, 2.1, 3.5], target: [2.15, 0.35, 0] },
};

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
  const powderDropRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Counter-rotating shredder rollers
    if (rollerARef.current) rollerARef.current.rotation.z -= delta * 3.5;
    if (rollerBRef.current) rollerBRef.current.rotation.z += delta * 3.5;

    // Pack gliding along conveyor line
    if (movingPackRef.current) {
      const cycle = ((t * 0.32) % 1);
      movingPackRef.current.position.x = -2.3 + cycle * 3.2;
    }

    // Black mass powder dropping into collection hopper
    if (powderDropRef.current) {
      const drop = ((t * 1.4) % 1);
      powderDropRef.current.position.y = 0.48 - drop * 0.45;
      powderDropRef.current.scale.setScalar(0.8 + Math.sin(drop * Math.PI) * 0.4);
    }
  });

  return (
    <group>
      {/* Main Factory Floor Base */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[6.4, 0.14, 2.5]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>

      {/* Conveyor Belt Track */}
      <mesh position={[-0.2, -0.18, 0]}>
        <boxGeometry args={[5.2, 0.14, 0.85]} />
        <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.5} />
      </mesh>

      {/* Moving Battery Cell along Conveyor */}
      <mesh ref={movingPackRef} position={[-2.1, 0.02, 0]}>
        <boxGeometry args={[0.36, 0.22, 0.42]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* 1. Discharge Station (x = -2.1) */}
      <group position={[-2.1, 0.25, 0]}>
        <mesh>
          <boxGeometry args={[0.72, 0.56, 0.96]} />
          <meshStandardMaterial
            color={activeIndex === 0 ? '#E89B3C' : '#475569'}
            transparent
            opacity={0.75}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* 2. SOH Testing Gate (x = -1.05) */}
      <group position={[-1.05, 0.35, 0]}>
        <mesh position={[0, 0, -0.44]}>
          <boxGeometry args={[0.14, 0.85, 0.14]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
        <mesh position={[0, 0, 0.44]}>
          <boxGeometry args={[0.14, 0.85, 0.14]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[0.3, 0.16, 1.02]} />
          <meshStandardMaterial
            color={activeIndex === 1 ? '#22C55E' : '#475569'}
            emissive={activeIndex === 1 ? '#22C55E' : '#000000'}
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* 3. Dismantling Bench (x = 0) */}
      <group position={[0, 0.28, 0]}>
        <mesh position={[0, 0.25, -0.52]}>
          <boxGeometry args={[0.7, 0.72, 0.14]} />
          <meshStandardMaterial color={activeIndex === 2 ? '#38BDF8' : '#475569'} />
        </mesh>
        <mesh position={[0, 0.55, -0.22]}>
          <boxGeometry args={[0.16, 0.16, 0.52]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.7} />
        </mesh>
      </group>

      {/* 4. Inert Nitrogen Shredder Chamber (x = 1.05) */}
      <group position={[1.05, 0.32, 0]}>
        {/* Glass Inert Chamber */}
        <mesh>
          <boxGeometry args={[0.92, 0.88, 1.05]} />
          <meshStandardMaterial
            color={activeIndex === 3 ? '#EF4444' : '#94A3B8'}
            transparent
            opacity={0.28}
            roughness={0.15}
          />
        </mesh>
        {/* Top Vapor Recovery Hood */}
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.22, 0.34, 0.3, 20]} />
          <meshStandardMaterial color="#64748B" metalness={0.7} />
        </mesh>
        {/* Dual Spinning Shredder Rollers */}
        <mesh ref={rollerARef} position={[-0.16, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.75, 10]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh ref={rollerBRef} position={[0.16, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.75, 10]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* 5. Sieving & Black Mass Collection Hopper (x = 2.15) */}
      <group position={[2.15, 0.15, 0]}>
        {/* Vibrating Sieve Screen */}
        <mesh position={[0, 0.38, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.78, 0.06, 0.86]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.6} />
        </mesh>
        {/* Falling Black Mass Stream */}
        <mesh ref={powderDropRef} position={[0, 0.18, 0]}>
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshStandardMaterial color="#18181B" roughness={0.9} />
        </mesh>
        {/* Black Mass Hopper Bin */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.38, 0.24, 0.52, 24]} />
          <meshStandardMaterial
            color={activeIndex === 4 ? '#B9F12F' : '#475569'}
            roughness={0.4}
            metalness={0.4}
          />
        </mesh>
        {/* Foil Scrap Side Bin (Cu/Al) */}
        <mesh position={[0.55, -0.32, 0.55]}>
          <boxGeometry args={[0.38, 0.32, 0.38]} />
          <meshStandardMaterial color="#D97706" metalness={0.75} roughness={0.3} />
        </mesh>
      </group>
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
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 6]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#BAE6FD" />
      <ShredderAndLine activeIndex={activeIndex} />
      <ConveyorCamera activeIndex={activeIndex} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        minDistance={2.2}
        maxDistance={8}
        maxPolarAngle={Math.PI / 2.1}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
