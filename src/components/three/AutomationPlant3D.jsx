import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';

const CHEMISTRY_COLOR = {
  NMC: '#3B82F6',
  LFP: '#22C55E',
  LCO: '#A855F7',
};

const CAMERA_TARGETS = {
  0: { pos: [-1.4, 2.2, 4.4], target: [-1.15, 0.25, 0.2] },
  1: { pos: [-0.7, 2.0, 4.3], target: [-0.75, 0.2, 0.4] },
  2: { pos: [0.3, 2.3, 4.5], target: [0.15, 0.4, 0] },
  3: { pos: [1.5, 2.2, 4.5], target: [1.3, 0.15, 0] },
};

function AutomationCamera({ activeStep, controlsRef }) {
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_TARGETS[0].pos));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_TARGETS[0].target));
  const animating = useRef(false);

  useEffect(() => {
    const cfg = CAMERA_TARGETS[activeStep] || CAMERA_TARGETS[0];
    desiredPos.current.set(...cfg.pos);
    desiredTarget.current.set(...cfg.target);
    animating.current = true;
  }, [activeStep]);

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

function PlantMachinery({ activeStep, chemistry }) {
  const mixerA = useRef(null);
  const mixerB = useRef(null);
  const pulseDot = useRef(null);
  const flowDot = useRef(null);

  const liquidColor = CHEMISTRY_COLOR[chemistry] || CHEMISTRY_COLOR.NMC;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (mixerA.current) mixerA.current.rotation.y += delta * 4.5;
    if (mixerB.current) mixerB.current.rotation.y -= delta * 4.0;

    // Slurry pump pulse from Slurry Tank -> 6 kL Reactors
    if (pulseDot.current) {
      const p = (t * 0.55) % 1;
      pulseDot.current.position.x = -1.75 + p * 1.6;
    }

    // Refined filtrate moving through Blue FRP Pipe -> lower recovery tanks
    if (flowDot.current) {
      const p = (t * 0.6) % 1;
      if (p < 0.65) {
        const k = p / 0.65;
        flowDot.current.position.set(0.5 + k * 1.45, 0.92, -0.35);
      } else {
        const k = (p - 0.65) / 0.35;
        flowDot.current.position.set(1.95, 0.92 - k * 0.95, -0.35 + k * 0.6);
      }
    }
  });

  return (
    <group>
      {/* Upper Mezzanine Deck & Lower Recovery Floor */}
      <mesh position={[-0.25, -0.58, 0]}>
        <boxGeometry args={[6.2, 0.14, 2.8]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>
      <mesh position={[-0.75, -0.02, -0.15]}>
        <boxGeometry args={[3.9, 0.1, 2.0]} />
        <meshStandardMaterial color="#334155" metalness={0.35} roughness={0.55} />
      </mesh>

      {/* 1. Bag-Up Hopper & Slurry Tank (x = -2.05) */}
      <group position={[-2.05, 0.52, -0.1]}>
        {/* Dry Black Mass Bag-Up Hopper */}
        <mesh position={[0, 0.68, 0]}>
          <cylinderGeometry args={[0.38, 0.16, 0.45, 20]} />
          <meshStandardMaterial
            color={activeStep === 0 ? '#E89B3C' : '#64748B'}
            metalness={0.5}
            roughness={0.35}
          />
        </mesh>
        {/* Wet Slurry Mixing Tank */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.72, 24]} />
          <meshStandardMaterial
            color={activeStep === 0 ? '#0EA5E9' : '#475569'}
            metalness={0.45}
            roughness={0.35}
          />
        </mesh>
        <mesh ref={mixerA} position={[0, 0.48, 0]}>
          <boxGeometry args={[0.52, 0.06, 0.1]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.8} />
        </mesh>
      </group>

      {/* 2. Automated PLC / SCADA Panel (x = -0.95, z = 0.85) */}
      <group position={[-0.95, 0.46, 0.82]}>
        <mesh position={[0, -0.12, 0]}>
          <boxGeometry args={[0.32, 0.68, 0.24]} />
          <meshStandardMaterial color="#334155" metalness={0.55} />
        </mesh>
        {/* Tilted Glowing SCADA Screen */}
        <mesh position={[0, 0.28, 0.05]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[0.62, 0.42, 0.08]} />
          <meshStandardMaterial color="#0F172A" metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.28, 0.095]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[0.5, 0.3, 0.02]} />
          <meshStandardMaterial
            color={liquidColor}
            emissive={liquidColor}
            emissiveIntensity={activeStep === 1 ? 0.95 : 0.45}
          />
        </mesh>
      </group>

      {/* 3. Dual 6 kL Boiler Leaching Reactors (x = -0.45 & x = 0.55) */}
      {[-0.45, 0.55].map((rx, idx) => (
        <group key={idx} position={[rx, 0.62, -0.25]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 1.05, 24]} />
            <meshStandardMaterial
              color={activeStep === 2 ? '#CBD5E1' : '#94A3B8'}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
          {/* Steam Heater Jacket Band */}
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.36, 24]} />
            <meshStandardMaterial
              color="#EA580C"
              emissive="#EA580C"
              emissiveIntensity={activeStep === 2 ? 0.55 : 0.2}
              roughness={0.4}
            />
          </mesh>
          {/* Agitator Motor & Indicator */}
          <mesh position={[0, 0.62, 0]} ref={idx === 1 ? mixerB : undefined}>
            <cylinderGeometry args={[0.14, 0.14, 0.22, 16]} />
            <meshStandardMaterial color={liquidColor} emissive={liquidColor} emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}

      {/* Slurry Transfer Pipe + Moving Pulse */}
      <mesh position={[-1.0, 0.38, -0.18]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 1.85, 12]} />
        <meshStandardMaterial color="#0284C7" metalness={0.35} roughness={0.3} />
      </mesh>
      <mesh ref={pulseDot} position={[-1.5, 0.38, -0.18]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color={liquidColor} emissive={liquidColor} emissiveIntensity={1} />
      </mesh>

      {/* 4. Filter Press + Iconic Blue FRP Pipe to Lower Recovery Deck (x = 1.65 to 2.25) */}
      <group position={[1.75, 0.0, 0]}>
        {/* Filter Press Stack */}
        <mesh position={[-0.25, 0.42, -0.35]}>
          <boxGeometry args={[0.68, 0.52, 0.56]} />
          <meshStandardMaterial color="#475569" metalness={0.55} />
        </mesh>
        {/* First Output: Graphite Cake Bin */}
        <mesh position={[-0.25, -0.25, -0.35]}>
          <boxGeometry args={[0.54, 0.42, 0.48]} />
          <meshStandardMaterial color="#18181B" roughness={0.8} />
        </mesh>

        {/* Molded Blue FRP Process Pipe Header */}
        <mesh position={[-0.65, 0.92, -0.35]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 1.75, 14]} />
          <meshStandardMaterial color="#0284C7" metalness={0.3} roughness={0.25} />
        </mesh>
        <mesh position={[0.2, 0.45, -0.35]}>
          <cylinderGeometry args={[0.06, 0.06, 0.96, 14]} />
          <meshStandardMaterial color="#0284C7" metalness={0.3} roughness={0.25} />
        </mesh>

        {/* Lower-Level Fiberglass Recovery Tanks (FRP) */}
        {[0.25, 0.9].map((tz, i) => (
          <mesh key={i} position={[0.45, -0.22, tz - 0.35]}>
            <cylinderGeometry args={[0.28, 0.28, 0.58, 20]} />
            <meshStandardMaterial
              color={activeStep === 3 ? liquidColor : '#0369A1'}
              emissive={activeStep === 3 ? liquidColor : '#000000'}
              emissiveIntensity={0.35}
              transparent
              opacity={0.78}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Pregnant Leach Solution Pulse in Blue FRP Pipe */}
      <mesh ref={flowDot} position={[1.0, 0.92, -0.35]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color={liquidColor} emissive={liquidColor} emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

export default function AutomationPlant3D({ activeStep = 0, chemistry = 'NMC' }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_TARGETS[0].pos, fov: 42 }}
      fallbackLabel="Loading 3D automated refinery..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 6]} intensity={1.75} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#BAE6FD" />
      <PlantMachinery activeStep={activeStep} chemistry={chemistry} />
      <AutomationCamera activeStep={activeStep} controlsRef={controlsRef} />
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
