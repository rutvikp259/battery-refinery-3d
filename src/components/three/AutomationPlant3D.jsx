import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const CHEMISTRY_COLOR = {
  NMC: '#3B82F6',
  LFP: '#22C55E',
  LCO: '#A855F7',
};

const CAMERA_TARGETS = {
  0: { pos: [-0.65, 2.35, 5.25], target: [-0.45, 0.16, 0.05] },
  1: { pos: [-0.35, 2.2, 5.05], target: [-0.25, 0.16, 0.1] },
  2: { pos: [0.15, 2.3, 5.05], target: [0.05, 0.24, 0] },
  3: { pos: [0.65, 2.35, 5.25], target: [0.4, 0.14, 0] },
};

function createBagUpHopperGeometry() {
  const pts = [
    new THREE.Vector2(0.14, -0.22),
    new THREE.Vector2(0.38, 0.22),
    new THREE.Vector2(0.41, 0.24),
    new THREE.Vector2(0.35, 0.24),
    new THREE.Vector2(0.12, -0.22),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

function createFrpBendCurve() {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.35, 0.92, -0.35),
    new THREE.Vector3(1.5, 0.92, -0.35),
    new THREE.Vector3(1.9, 0.9, -0.35),
    new THREE.Vector3(1.95, 0.68, -0.25),
    new THREE.Vector3(1.95, -0.05, 0.2),
  ]);
}

const _frpPos = new THREE.Vector3();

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

function PlantMachinery({ activeStep, chemistry }) {
  const mixerA = useRef(null);
  const mixerB = useRef(null);
  const pulseDot = useRef(null);
  const flowDot = useRef(null);

  const hopperGeo = useMemo(() => createBagUpHopperGeometry(), []);
  const frpCurve = useMemo(() => createFrpBendCurve(), []);
  const frpPipeGeo = useMemo(() => new THREE.TubeGeometry(frpCurve, 36, 0.06, 14, false), [frpCurve]);

  useEffect(() => {
    return () => {
      hopperGeo.dispose();
      frpPipeGeo.dispose();
    };
  }, [hopperGeo, frpPipeGeo]);

  const liquidColor = CHEMISTRY_COLOR[chemistry] || CHEMISTRY_COLOR.NMC;
  const reducedMotion = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (mixerA.current) mixerA.current.rotation.y += delta * 4.5;
    if (mixerB.current) mixerB.current.rotation.y -= delta * 4.0;

    if (pulseDot.current) {
      const p = (t * 0.55) % 1;
      pulseDot.current.position.x = -1.75 + p * 1.6;
    }

    if (flowDot.current) {
      const p = (t * 0.6) % 1;
      frpCurve.getPointAt(p, _frpPos);
      flowDot.current.position.copy(_frpPos);
    }
  });

  return (
    <group>
      {/* Brushed Recovery Floor, Grounded Steel Columns & Upper Mezzanine Structural Platform */}
      <RoundedBox args={[6.3, 0.16, 2.85]} radius={0.04} smoothness={3} position={[-0.25, -0.58, 0]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.8} roughness={0.32} clearcoat={0.3} />
      </RoundedBox>
      {[-2.62, -0.75, 1.12].map((mx) =>
        [-1.08, 0.78].map((mz) => (
          <RoundedBox key={`${mx}-${mz}`} args={[0.12, 0.52, 0.12]} radius={0.02} smoothness={2} position={[mx, -0.29, mz]}>
            <meshPhysicalMaterial color="#475569" metalness={0.88} roughness={0.24} />
          </RoundedBox>
        ))
      )}
      <RoundedBox args={[3.95, 0.12, 2.04]} radius={0.03} smoothness={3} position={[-0.75, -0.02, -0.15]}>
        <meshPhysicalMaterial color="#334155" metalness={0.82} roughness={0.26} />
      </RoundedBox>

      {/* 1. Bag-Up Conical Hopper & Glass-Walled Slurry Tank (x = -2.05) */}
      <group position={[-2.05, 0.52, -0.1]}>
        <mesh geometry={hopperGeo} position={[0, 0.68, 0]}>
          <meshPhysicalMaterial
            color={activeStep === 0 ? '#E57E38' : '#64748B'}
            metalness={0.9}
            roughness={0.2}
            clearcoat={0.6}
          />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.74, 28]} />
          <meshPhysicalMaterial
            color={activeStep === 0 ? '#0EA5E9' : '#475569'}
            metalness={0.78}
            roughness={0.22}
            clearcoat={0.75}
          />
        </mesh>
        {/* Translucent Slurry Sight-Glass Viewport Band */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.405, 0.405, 0.24, 28, 1, true]} />
          <meshPhysicalMaterial
            color={liquidColor}
            emissive={liquidColor}
            emissiveIntensity={0.35}
            transparent
            opacity={0.55}
            roughness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Base Support Skirt */}
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.42, 0.45, 0.12, 28]} />
          <meshPhysicalMaterial color="#1E293B" metalness={0.88} roughness={0.26} />
        </mesh>
        <RoundedBox ref={mixerA} args={[0.52, 0.06, 0.1]} radius={0.015} smoothness={2} position={[0, 0.48, 0]}>
          <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.12} />
        </RoundedBox>
      </group>

      {/* 2. Automated PLC / SCADA HMI Panel (x = -0.95, z = 0.82) */}
      <group position={[-0.95, 0.46, 0.82]}>
        <RoundedBox args={[0.32, 0.68, 0.24]} radius={0.03} smoothness={3} position={[0, -0.12, 0]}>
          <meshPhysicalMaterial color="#334155" metalness={0.86} roughness={0.24} />
        </RoundedBox>
        <RoundedBox
          args={[0.64, 0.44, 0.08]}
          radius={0.025}
          smoothness={3}
          position={[0, 0.28, 0.05]}
          rotation={[-0.35, 0, 0]}
        >
          <meshPhysicalMaterial color="#0F172A" metalness={0.7} roughness={0.2} clearcoat={0.8} />
        </RoundedBox>
        <RoundedBox
          args={[0.5, 0.3, 0.02]}
          radius={0.01}
          smoothness={2}
          position={[0, 0.28, 0.095]}
          rotation={[-0.35, 0, 0]}
        >
          <meshStandardMaterial
            color={liquidColor}
            emissive={liquidColor}
            emissiveIntensity={activeStep === 1 ? 0.95 : 0.45}
          />
        </RoundedBox>
      </group>

      {/* 3. Dual 6 kL Stainless Steam-Jacketed Leaching Reactors */}
      {[-0.45, 0.55].map((rx, idx) => (
        <group key={idx} position={[rx, 0.62, -0.25]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 1.05, 32]} />
            <meshPhysicalMaterial
              color={activeStep === 2 ? '#E2E8F0' : '#94A3B8'}
              metalness={0.94}
              roughness={0.16}
              clearcoat={0.85}
            />
          </mesh>
          {/* Domed Pressure Head */}
          <mesh position={[0, 0.52, 0]} scale={[1, 0.36, 1]}>
            <sphereGeometry args={[0.42, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.15} clearcoat={0.9} />
          </mesh>
          {/* Copper/Orange Steam Jacket Band */}
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.36, 32]} />
            <meshPhysicalMaterial
              color="#E57E38"
              emissive="#EA580C"
              emissiveIntensity={activeStep === 2 ? 0.5 : 0.15}
              metalness={0.78}
              roughness={0.24}
            />
          </mesh>
          {/* Base Reactor Support Skirt */}
          <mesh position={[0, -0.54, 0]}>
            <cylinderGeometry args={[0.43, 0.46, 0.1, 28]} />
            <meshPhysicalMaterial color="#1E293B" metalness={0.88} roughness={0.26} />
          </mesh>
          {/* Top Servo Agitator Motor + Impeller Bar */}
          <group position={[0, 0.72, 0]} ref={idx === 1 ? mixerB : undefined}>
            <mesh>
              <cylinderGeometry args={[0.14, 0.14, 0.22, 20]} />
              <meshStandardMaterial color={liquidColor} emissive={liquidColor} emissiveIntensity={0.45} />
            </mesh>
            <RoundedBox args={[0.46, 0.04, 0.06]} radius={0.01} smoothness={2} position={[0, 0.12, 0]}>
              <meshPhysicalMaterial color="#F8FAFC" metalness={0.96} roughness={0.12} />
            </RoundedBox>
          </group>
        </group>
      ))}

      {/* Slurry Transfer Pipe + Moving Pulse */}
      <mesh position={[-1.0, 0.38, -0.18]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 1.85, 16]} />
        <meshPhysicalMaterial color="#0284C7" metalness={0.45} roughness={0.2} clearcoat={0.8} />
      </mesh>
      <mesh ref={pulseDot} position={[-1.5, 0.38, -0.18]}>
        <sphereGeometry args={[0.08, 14, 14]} />
        <meshStandardMaterial color={liquidColor} emissive={liquidColor} emissiveIntensity={1.1} />
      </mesh>

      {/* 4. Segmented Filter Press + Seamless Blue FRP Overhead Transfer Pipe + Lower Tanks */}
      <group position={[1.75, 0.0, 0]}>
        <RoundedBox args={[0.7, 0.54, 0.58]} radius={0.03} smoothness={3} position={[-0.25, 0.42, -0.35]}>
          <meshPhysicalMaterial color="#475569" metalness={0.85} roughness={0.24} clearcoat={0.5} />
        </RoundedBox>
        {[-0.48, -0.36, -0.24, -0.12, 0.0].map((px, idx) => (
          <RoundedBox key={idx} args={[0.045, 0.58, 0.62]} radius={0.01} smoothness={2} position={[px, 0.42, -0.35]}>
            <meshPhysicalMaterial color={idx % 2 === 0 ? '#1E293B' : '#64748B'} metalness={0.75} roughness={0.28} />
          </RoundedBox>
        ))}
        <RoundedBox args={[0.56, 0.42, 0.5]} radius={0.03} smoothness={3} position={[-0.25, -0.25, -0.35]}>
          <meshPhysicalMaterial color="#18181B" metalness={0.25} roughness={0.78} />
        </RoundedBox>

        {[0.25, 0.9].map((tz, i) => (
          <mesh key={i} position={[0.45, -0.22, tz - 0.35]}>
            <cylinderGeometry args={[0.28, 0.28, 0.58, 28]} />
            <meshPhysicalMaterial
              color={activeStep === 3 ? liquidColor : '#0369A1'}
              emissive={activeStep === 3 ? liquidColor : '#000000'}
              emissiveIntensity={0.35}
              metalness={0.18}
              roughness={0.16}
              clearcoat={0.95}
              transparent
              opacity={0.82}
            />
          </mesh>
        ))}
      </group>

      {/* Seamless Blue FRP Pipeline */}
      <mesh geometry={frpPipeGeo}>
        <meshPhysicalMaterial color="#0284C7" metalness={0.35} roughness={0.18} clearcoat={0.9} />
      </mesh>

      <mesh ref={flowDot} position={[1.0, 0.92, -0.35]}>
        <sphereGeometry args={[0.075, 14, 14]} />
        <meshStandardMaterial color={liquidColor} emissive={liquidColor} emissiveIntensity={1.1} />
      </mesh>

      <ContactShadows
        position={[-0.25, -0.68, 0]}
        opacity={0.44}
        scale={9}
        blur={2.2}
        far={2.8}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function AutomationPlant3D({ activeStep = 0, chemistry = 'NMC' }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_TARGETS[0].pos, fov: 40 }}
      fallbackLabel="Loading 3D automated refinery..."
    >
      <StudioLighting3D sparkleCount={14} sparkleColor="#E57E38" sparkleScale={[6.4, 2.8, 3.2]} />
      <PlantMachinery activeStep={activeStep} chemistry={chemistry} />
      <AutomationCamera activeStep={activeStep} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        target={CAMERA_TARGETS[0].target}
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
