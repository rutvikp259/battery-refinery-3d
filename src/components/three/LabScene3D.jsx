import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, MeshDistortMaterial, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const CAMERA_STOPS = {
  overview: { pos: [0, 2.5, 6.1], target: [0, 0.3, 0] },
  testing: { pos: [-1.7, 1.55, 3.3], target: [-1.55, 0.35, 0] },
  fume: { pos: [0, 1.55, 3.1], target: [0, 0.55, -0.1] },
  radiation: { pos: [1.7, 1.55, 3.3], target: [1.55, 0.4, 0] },
};

function createErlenmeyerGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.18, 0.0),
    new THREE.Vector2(0.2, 0.06),
    new THREE.Vector2(0.08, 0.34),
    new THREE.Vector2(0.075, 0.46),
    new THREE.Vector2(0.1, 0.49),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

function createVialGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.045, 0.015),
    new THREE.Vector2(0.055, 0.05),
    new THREE.Vector2(0.055, 0.24),
    new THREE.Vector2(0.068, 0.255),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

function createHoodDomeGeometry() {
  const pts = [
    new THREE.Vector2(0.86, 0.0),
    new THREE.Vector2(0.88, 0.06),
    new THREE.Vector2(0.72, 0.16),
    new THREE.Vector2(0.28, 0.32),
    new THREE.Vector2(0.24, 0.62),
    new THREE.Vector2(0.27, 0.66),
  ];
  return new THREE.LatheGeometry(pts, 40);
}

function createCondenserCoilGeometry() {
  const pts = [];
  for (let i = 0; i <= 54; i++) {
    const t = i / 54;
    const angle = t * Math.PI * 6;
    pts.push(new THREE.Vector3(Math.cos(angle) * 0.11, t * 0.44, Math.sin(angle) * 0.11));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.016, 10, false);
}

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

  useEffect(() => {
    const controls = controlsRef?.current;
    if (!controls) return undefined;
    const cancel = () => {
      animatingRef.current = false;
    };
    controls.addEventListener('start', cancel);
    return () => controls.removeEventListener('start', cancel);
  }, [controlsRef]);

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
  const carouselRef = useRef(null);
  const laserArmRef = useRef(null);
  const rotorRef = useRef(null);
  const evPackRef = useRef(null);
  const dropletRefs = useRef([]);

  const flaskGeo = useMemo(() => createErlenmeyerGeometry(), []);
  const vialGeo = useMemo(() => createVialGeometry(), []);
  const hoodDomeGeo = useMemo(() => createHoodDomeGeometry(), []);
  const coilGeo = useMemo(() => createCondenserCoilGeometry(), []);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => {
      flaskGeo.dispose();
      vialGeo.dispose();
      hoodDomeGeo.dispose();
      coilGeo.dispose();
    };
  }, [flaskGeo, vialGeo, hoodDomeGeo, coilGeo]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    // Station 1: Smooth rotary vial carousel & precision XRF scanning arm
    if (carouselRef.current) {
      carouselRef.current.rotation.y += delta * 0.55;
    }
    if (laserArmRef.current) {
      laserArmRef.current.rotation.z = Math.sin(t * 1.8) * 0.08;
    }

    // Station 2: Exhaust turbine + rising vapor pearls inside glass enclosure
    if (rotorRef.current) {
      rotorRef.current.rotation.y += delta * 5.2;
    }
    dropletRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cycle = (t * 0.42 + idx * 0.17) % 1;
      mesh.position.y = 0.55 + cycle * 0.85;
      mesh.position.x = Math.sin(t * 2.2 + idx * 1.4) * 0.12;
      mesh.scale.setScalar(0.5 + (1 - cycle) * 0.55);
    });

    // Station 3: EV battery pack gliding smoothly through the ring scanner
    if (evPackRef.current) {
      evPackRef.current.position.z = Math.sin(t * 0.9) * 0.45;
    }
  });

  const pillarAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const vialColors = ['#38BDF8', '#2563EB', '#10B981', '#F59E0B', '#A855F7', '#18181B'];

  return (
    <group>
      {/* Sleek Smoked-Obsidian Circular Studio Stage */}
      <mesh position={[0, -0.46, 0]}>
        <cylinderGeometry args={[3.9, 4.15, 0.09, 64]} />
        <meshPhysicalMaterial
          color="#090E1A"
          metalness={0.8}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, -0.41, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.82, 0.014, 12, 72]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0284C7"
          emissiveIntensity={0.55}
          roughness={0.2}
        />
      </mesh>

      {/* ─── STATION 1 (LEFT): Rotary XRF / ICP-OES Assay Spectrometer ─── */}
      <group position={[-2.05, 0, 0]}>
        {/* Sculpted Cylindrical Turret Base */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.78, 0.86, 0.36, 40]} />
          <meshPhysicalMaterial color="#1E293B" metalness={0.85} roughness={0.18} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.04, 40]} />
          <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.12} clearcoat={1} />
        </mesh>

        {/* Machined Spectrometer Housing + Angled OLED Display */}
        <group position={[-0.18, 0.3, -0.24]}>
          <RoundedBox args={[0.68, 0.56, 0.44]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color={activeStop === 'testing' ? '#1E3A8A' : '#334155'}
              metalness={0.82}
              roughness={0.16}
              clearcoat={0.95}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.48, 0.24, 0.03]}
            radius={0.02}
            smoothness={3}
            position={[0, 0.06, 0.22]}
            rotation={[-0.12, 0, 0]}
          >
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={activeStop === 'testing' ? 1.1 : 0.65}
            />
          </RoundedBox>
        </group>

        {/* Rotary Carousel Holding 6 Crystal Borosilicate Sample Vials */}
        <group position={[0.24, 0.02, 0.2]} ref={carouselRef}>
          <mesh>
            <cylinderGeometry args={[0.36, 0.38, 0.05, 32]} />
            <meshPhysicalMaterial color="#94A3B8" metalness={0.9} roughness={0.14} clearcoat={1} />
          </mesh>
          {vialColors.map((col, idx) => {
            const a = (idx / vialColors.length) * Math.PI * 2;
            const vx = Math.cos(a) * 0.23;
            const vz = Math.sin(a) * 0.23;
            return (
              <group key={idx} position={[vx, 0.02, vz]}>
                <mesh geometry={vialGeo}>
                  <meshPhysicalMaterial
                    color="#E0F2FE"
                    roughness={0.05}
                    clearcoat={1}
                    transparent
                    opacity={0.42}
                    ior={1.5}
                  />
                </mesh>
                <mesh position={[0, 0.1, 0]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.14, 16]} />
                  <meshStandardMaterial
                    color={col}
                    emissive={col}
                    emissiveIntensity={0.45}
                    roughness={0.15}
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* Grounded Precision Laser Probe Post & Scanning Arm */}
        <mesh position={[0.06, 0.23, 0.04]}>
          <cylinderGeometry args={[0.024, 0.032, 0.48, 16]} />
          <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.14} />
        </mesh>
        <group position={[0.06, 0.46, 0.04]} ref={laserArmRef}>
          <mesh position={[0.14, 0, 0.11]} rotation={[0, -0.62, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 0.34, 12]} />
            <meshPhysicalMaterial color="#E2E8F0" metalness={0.92} roughness={0.12} />
          </mesh>
          <mesh position={[0.25, -0.14, 0.2]} rotation={[0, 0, 0.12]}>
            <coneGeometry args={[0.055, 0.24, 20]} />
            <meshStandardMaterial
              color="#B9F12F"
              emissive="#B9F12F"
              emissiveIntensity={1.2}
              transparent
              opacity={0.48}
            />
          </mesh>
        </group>
      </group>

      {/* ─── STATION 2 (CENTER): Sculpted Cylindrical Glass Reactor & Condenser ─── */}
      <group position={[0, 0, -0.15]}>
        {/* Circular Brushed Pedestal */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.88, 0.94, 0.36, 48]} />
          <meshPhysicalMaterial color="#0F172A" metalness={0.85} roughness={0.18} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.88, 0.88, 0.04, 48]} />
          <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.12} clearcoat={1} />
        </mesh>

        {/* 4 Slender Titanium Support Columns */}
        {pillarAngles.map((ang, i) => (
          <mesh key={i} position={[Math.cos(ang) * 0.78, 0.56, Math.sin(ang) * 0.78]}>
            <cylinderGeometry args={[0.028, 0.028, 1.12, 16]} />
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.12} />
          </mesh>
        ))}

        {/* Seamless Curved Optical Borosilicate Glass Cylinder Shield */}
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 1.06, 48, 1, true]} />
          <meshPhysicalMaterial
            color="#E0F2FE"
            roughness={0.04}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.03}
            transparent
            opacity={0.18}
            ior={1.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Tapered Lathe Titanium Extraction Hood Dome */}
        <mesh geometry={hoodDomeGeo} position={[0, 1.08, 0]}>
          <meshPhysicalMaterial
            color={activeStop === 'fume' ? '#D97706' : '#334155'}
            metalness={0.88}
            roughness={0.16}
            clearcoat={1}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh ref={rotorRef} position={[0, 1.24, 0]}>
          <boxGeometry args={[0.36, 0.03, 0.07]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.85} />
        </mesh>

        {/* Left & Right Sculpted Lathe Erlenmeyer Glass Reactors + Morphing Liquid + Retort Clamps */}
        {[
          { x: -0.28, liquid: '#2563EB', glow: '#3B82F6', speed: 2.5 },
          { x: 0.28, liquid: '#F59E0B', glow: '#EA580C', speed: 2.9 },
        ].map((cfg, i) => (
          <group key={i} position={[cfg.x, 0.0, 0.04]}>
            <mesh geometry={flaskGeo}>
              <meshPhysicalMaterial
                color="#FFFFFF"
                roughness={0.05}
                clearcoat={1}
                transparent
                opacity={0.34}
                ior={1.5}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.072, 0.072, 0.035, 20]} />
              <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.14} />
            </mesh>
            <mesh position={[0, 0.13, 0]}>
              <sphereGeometry args={[0.115, 24, 24]} />
              <MeshDistortMaterial
                color={cfg.liquid}
                emissive={cfg.glow}
                emissiveIntensity={0.55}
                roughness={0.14}
                metalness={0.28}
                distort={0.22}
                speed={cfg.speed}
              />
            </mesh>
            <mesh geometry={coilGeo} position={[0, 0.47, 0]}>
              <meshPhysicalMaterial
                color="#BAE6FD"
                roughness={0.08}
                clearcoat={1}
                transparent
                opacity={0.62}
              />
            </mesh>
          </group>
        ))}

        {/* Rising Pearlescent Mist Pearls */}
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              dropletRefs.current[idx] = el;
            }}
            position={[0, 0.58 + idx * 0.15, 0.05]}
          >
            <sphereGeometry args={[0.042, 14, 14]} />
            <meshPhysicalMaterial
              color="#E0F2FE"
              emissive="#7DD3FC"
              emissiveIntensity={0.55}
              roughness={0.08}
              transparent
              opacity={0.65}
            />
          </mesh>
        ))}
      </group>

      {/* ─── STATION 3 (RIGHT): Circular CT-Style Radiation Screening Ring ─── */}
      <group position={[2.05, 0, 0]}>
        {/* Sculpted Inspection Bed Base */}
        <RoundedBox args={[1.26, 0.28, 1.48]} radius={0.08} smoothness={4} position={[0, -0.24, 0]}>
          <meshPhysicalMaterial color="#1E293B" metalness={0.85} roughness={0.18} clearcoat={0.9} />
        </RoundedBox>

        {/* Brushed Stainless Guide Rails + Micro Rollers */}
        {[-0.24, 0.24].map((rx, i) => (
          <mesh key={i} position={[rx, -0.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.32, 12]} />
            <meshPhysicalMaterial color="#E2E8F0" metalness={0.95} roughness={0.1} />
          </mesh>
        ))}
        {[-0.45, -0.15, 0.15, 0.45].map((rz, idx) => (
          <mesh key={idx} position={[0, -0.075, rz]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.016, 0.016, 0.46, 12]} />
            <meshPhysicalMaterial color="#94A3B8" metalness={0.9} roughness={0.18} />
          </mesh>
        ))}

        {/* Machined Ring Cradle Stanchions */}
        {[-0.46, 0.46].map((cx, idx) => (
          <RoundedBox key={idx} args={[0.14, 0.24, 0.24]} radius={0.02} smoothness={2} position={[cx, -0.04, 0]}>
            <meshPhysicalMaterial color="#334155" metalness={0.88} roughness={0.18} />
          </RoundedBox>
        ))}

        {/* Circular Precision Screening Ring Gantry */}
        <group position={[0, 0.45, 0]}>
          <mesh>
            <torusGeometry args={[0.56, 0.09, 24, 60]} />
            <meshPhysicalMaterial
              color={activeStop === 'radiation' ? '#EA580C' : '#334155'}
              metalness={0.9}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>
          {/* Glowing Inner Diagnostic Halo Ring */}
          <mesh>
            <torusGeometry args={[0.47, 0.02, 14, 56]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#10B981"
              emissiveIntensity={activeStop === 'radiation' ? 1.4 : 0.75}
            />
          </mesh>
          {/* Optical Scan Curtain Disc inside Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.015, 36]} />
            <meshStandardMaterial
              color="#34D399"
              emissive="#10B981"
              emissiveIntensity={0.6}
              transparent
              opacity={0.14}
            />
          </mesh>
        </group>

        {/* Moving Detailed Prismatic EV Cell Module */}
        <group ref={evPackRef} position={[0, 0.14, 0]}>
          <RoundedBox args={[0.5, 0.22, 0.62]} radius={0.04} smoothness={4}>
            <meshPhysicalMaterial color="#0F172A" metalness={0.85} roughness={0.16} clearcoat={1} />
          </RoundedBox>
          {/* Positive Copper & Negative Chrome Terminals */}
          <mesh position={[-0.14, 0.13, -0.18]}>
            <cylinderGeometry args={[0.045, 0.045, 0.06, 18]} />
            <meshPhysicalMaterial color="#D97706" metalness={0.94} roughness={0.14} />
          </mesh>
          <mesh position={[0.14, 0.13, -0.18]}>
            <cylinderGeometry args={[0.045, 0.045, 0.06, 18]} />
            <meshPhysicalMaterial color="#F1F5F9" metalness={0.96} roughness={0.1} />
          </mesh>
          {/* Illuminated Health LED Bar */}
          <mesh position={[0, 0.12, 0.16]}>
            <boxGeometry args={[0.32, 0.02, 0.06]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.95} />
          </mesh>
        </group>
      </group>

      {/* Soft Studio Grounding Shadows */}
      <ContactShadows
        position={[0, -0.4, 0]}
        opacity={0.55}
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

export default function LabScene3D({ activeStop = 'overview' }) {
  const controlsRef = useRef(null);

  return (
    <ViewportCanvas
      camera={{ position: CAMERA_STOPS.overview.pos, fov: 40 }}
      fallbackLabel="Loading 3D testing & radiation labs..."
    >
      <StudioLighting3D sparkleCount={26} sparkleScale={[7, 3, 4]} />
      <LabEquipment activeStop={activeStop} />
      <CameraRig activeStop={activeStop} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        target={CAMERA_STOPS.overview.target}
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.2}
        maxDistance={8.5}
        maxPolarAngle={Math.PI / 2.08}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
