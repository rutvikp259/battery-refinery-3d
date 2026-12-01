import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import StudioLighting3D from './StudioLighting3D';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

function createRescueCableCurve() {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, 0.25, 0.16),
    new THREE.Vector3(0.22, 0.04, 0.28),
    new THREE.Vector3(0.75, 0.22, 0.12),
  ]);
}

const _cablePos = new THREE.Vector3();

function SolarEvStationModel({ reducedMotion }) {
  const pulseRef = useRef(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      const cycle = (t * 0.7) % 1;
      pulseRef.current.position.x = -0.35 + cycle * 1.15;
      pulseRef.current.position.y = 0.05 + Math.sin(cycle * Math.PI) * 0.12;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      <RoundedBox args={[3.45, 0.14, 2.25]} radius={0.04} smoothness={3} position={[0, -0.1, 0]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.82} roughness={0.3} clearcoat={0.4} />
      </RoundedBox>

      {/* Structural Brushed Steel Canopy Pillars */}
      <RoundedBox args={[0.12, 1.62, 0.12]} radius={0.02} smoothness={2} position={[-0.9, 0.75, -0.5]}>
        <meshPhysicalMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.12, 1.62, 0.12]} radius={0.02} smoothness={2} position={[0.1, 0.75, -0.5]}>
        <meshPhysicalMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
      </RoundedBox>

      {/* Tilted Monocrystalline Solar Canopy + Aluminum Trim */}
      <group position={[-0.4, 1.58, -0.1]} rotation={[0.28, 0, 0]}>
        <RoundedBox args={[2.14, 0.08, 1.38]} radius={0.025} smoothness={3}>
          <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.18} />
        </RoundedBox>
        <RoundedBox args={[1.98, 0.03, 1.22]} radius={0.01} smoothness={2} position={[0, 0.045, 0]}>
          <meshPhysicalMaterial
            color="#1D4ED8"
            emissive="#1E40AF"
            emissiveIntensity={0.35}
            metalness={0.85}
            roughness={0.12}
            clearcoat={1}
          />
        </RoundedBox>
      </group>

      {/* Second-Life Battery Cabinet */}
      <RoundedBox args={[0.8, 0.96, 0.62]} radius={0.04} smoothness={4} position={[-0.4, 0.45, -0.15]}>
        <meshPhysicalMaterial color="#334155" metalness={0.84} roughness={0.24} clearcoat={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.14, 0.03]} radius={0.015} smoothness={2} position={[-0.4, 0.62, 0.165]}>
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.85} />
      </RoundedBox>

      {/* Sleek EV Charger Pedestal */}
      <RoundedBox args={[0.4, 1.02, 0.36]} radius={0.04} smoothness={4} position={[0.88, 0.48, 0.15]}>
        <meshPhysicalMaterial color="#F1F5F9" metalness={0.55} roughness={0.18} clearcoat={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.24, 0.18, 0.03]} radius={0.015} smoothness={2} position={[0.88, 0.74, 0.335]}>
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.95} />
      </RoundedBox>

      {/* Conduit & Energy Pulse */}
      <RoundedBox args={[1.25, 0.06, 0.08]} radius={0.015} smoothness={2} position={[0.24, 0.03, 0]}>
        <meshPhysicalMaterial color="#64748B" metalness={0.85} roughness={0.25} />
      </RoundedBox>
      <mesh ref={pulseRef} position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.075, 14, 14]} />
        <meshStandardMaterial color="#E57E38" emissive="#E57E38" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function HomeInverterModel({ reducedMotion }) {
  const barRef = useRef(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (barRef.current) {
      barRef.current.scale.x = 0.75 + Math.sin(t * 2.6) * 0.25;
    }
  });

  return (
    <group position={[0, -0.15, 0]}>
      <RoundedBox args={[2.95, 2.02, 0.14]} radius={0.04} smoothness={3} position={[0, 0.25, -0.35]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.65} roughness={0.35} clearcoat={0.3} />
      </RoundedBox>

      {/* Brushed Anodized Wall-Mounted Lithium Inverter Body */}
      <RoundedBox args={[1.18, 1.38, 0.36]} radius={0.06} smoothness={4} position={[-0.25, 0.3, -0.08]}>
        <meshPhysicalMaterial
          color="#E2E8F0"
          metalness={0.78}
          roughness={0.2}
          clearcoat={0.85}
        />
      </RoundedBox>

      {/* Glass Display Panel + Dynamic SOC Bar */}
      <RoundedBox args={[0.86, 0.36, 0.03]} radius={0.02} smoothness={3} position={[-0.25, 0.65, 0.11]}>
        <meshPhysicalMaterial color="#090D16" metalness={0.3} roughness={0.12} clearcoat={1} />
      </RoundedBox>
      <RoundedBox ref={barRef} args={[0.64, 0.1, 0.02]} radius={0.01} smoothness={2} position={[-0.25, 0.65, 0.132]}>
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.95} />
      </RoundedBox>

      {/* Slotted Extruded Aluminum Heatsink Module + AC Conduit */}
      <RoundedBox args={[0.86, 0.44, 0.03]} radius={0.02} smoothness={3} position={[-0.25, -0.08, 0.11]}>
        <meshPhysicalMaterial color="#334155" metalness={0.88} roughness={0.25} />
      </RoundedBox>
      {[-0.6, -0.48, -0.36, -0.24, -0.12, 0, 0.12].map((fx, idx) => (
        <RoundedBox key={idx} args={[0.035, 0.38, 0.045]} radius={0.008} smoothness={2} position={[fx, -0.08, 0.132]}>
          <meshPhysicalMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.72, 0.06, 0.06]} radius={0.015} smoothness={2} position={[0.38, 0.25, -0.18]}>
        <meshPhysicalMaterial color="#64748B" metalness={0.85} roughness={0.25} />
      </RoundedBox>

      {/* Auxiliary Loads: CCTV Camera + Wi-Fi Router */}
      <group position={[0.85, 0.65, -0.1]}>
        <RoundedBox args={[0.32, 0.2, 0.22]} radius={0.03} smoothness={3}>
          <meshPhysicalMaterial color="#CBD5E1" metalness={0.82} roughness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.12, 20]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            emissive="#0EA5E9"
            emissiveIntensity={0.7}
            clearcoat={1}
          />
        </mesh>
      </group>

      <group position={[0.85, -0.05, -0.1]}>
        <RoundedBox args={[0.42, 0.16, 0.3]} radius={0.025} smoothness={3}>
          <meshPhysicalMaterial color="#334155" metalness={0.65} roughness={0.3} />
        </RoundedBox>
        <mesh position={[-0.12, 0.22, -0.06]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 12]} />
          <meshPhysicalMaterial color="#E2E8F0" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0.12, 0.22, -0.06]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 12]} />
          <meshPhysicalMaterial color="#E2E8F0" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function CleanGeneratorModel({ reducedMotion }) {
  const fanRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (fanRef.current) {
      fanRef.current.rotation.z -= delta * 3.8;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      <RoundedBox args={[3.24, 0.18, 1.78]} radius={0.04} smoothness={4} position={[0, -0.08, 0]}>
        <meshPhysicalMaterial color="#0F172A" metalness={0.86} roughness={0.28} clearcoat={0.4} />
      </RoundedBox>

      {/* Main Clean Battery Generator Enclosure */}
      <RoundedBox args={[2.82, 1.36, 1.46]} radius={0.06} smoothness={4} position={[0, 0.68, 0]}>
        <meshPhysicalMaterial color="#1E293B" metalness={0.82} roughness={0.24} clearcoat={0.65} />
      </RoundedBox>

      {/* Recessed Glazed Polycarbonate Battery Rack Window */}
      <RoundedBox args={[1.42, 0.88, 0.025]} radius={0.025} smoothness={3} position={[-0.42, 0.68, 0.728]}>
        <meshPhysicalMaterial color="#09131C" roughness={0.08} metalness={0.2} clearcoat={1} />
      </RoundedBox>
      {[-0.82, -0.42, -0.02].map((rx, idx) => (
        <RoundedBox
          key={idx}
          args={[0.3, 0.72, 0.025]}
          radius={0.015}
          smoothness={2}
          position={[rx, 0.68, 0.745]}
        >
          <meshStandardMaterial color="#22C55E" emissive="#16A34A" emissiveIntensity={0.55} />
        </RoundedBox>
      ))}
      <RoundedBox args={[1.44, 0.9, 0.015]} radius={0.025} smoothness={3} position={[-0.42, 0.68, 0.766]}>
        <meshPhysicalMaterial color="#BAE6FD" roughness={0.06} clearcoat={1} transparent opacity={0.22} />
      </RoundedBox>

      {/* Machined Cooling Fan Shroud + Guard Rings */}
      <group position={[0.78, 0.68, 0.74]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.06, 28]} />
          <meshPhysicalMaterial color="#475569" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.052]}>
          <torusGeometry args={[0.34, 0.014, 10, 28]} />
          <meshPhysicalMaterial color="#94A3B8" metalness={0.94} roughness={0.16} />
        </mesh>
        <group ref={fanRef} position={[0, 0, 0.032]}>
          <RoundedBox args={[0.62, 0.1, 0.03]} radius={0.01} smoothness={2}>
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.15} />
          </RoundedBox>
          <RoundedBox args={[0.62, 0.1, 0.03]} radius={0.01} smoothness={2} rotation={[0, 0, Math.PI / 2]}>
            <meshPhysicalMaterial color="#CBD5E1" metalness={0.95} roughness={0.15} />
          </RoundedBox>
        </group>
      </group>

      {/* Top HV Output Busbar Fin */}
      <RoundedBox args={[1.82, 0.12, 0.38]} radius={0.025} smoothness={3} position={[0, 1.42, 0]}>
        <meshPhysicalMaterial
          color="#E57E38"
          emissive="#EA580C"
          emissiveIntensity={0.35}
          metalness={0.9}
          roughness={0.2}
        />
      </RoundedBox>
    </group>
  );
}

function HighwayRescueModel({ reducedMotion }) {
  const chargePulseRef = useRef(null);
  const beaconRef = useRef(null);
  const cableCurve = useMemo(() => createRescueCableCurve(), []);
  const cableGeo = useMemo(() => new THREE.TubeGeometry(cableCurve, 24, 0.028, 10, false), [cableCurve]);

  useEffect(() => {
    return () => cableGeo.dispose();
  }, [cableGeo]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (chargePulseRef.current) {
      const p = (t * 0.9) % 1;
      cableCurve.getPointAt(p, _cablePos);
      chargePulseRef.current.position.copy(_cablePos);
    }
    if (beaconRef.current) {
      beaconRef.current.intensity = 1 + Math.sin(t * 7) * 0.8;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      <RoundedBox args={[4.25, 0.12, 2.02]} radius={0.035} smoothness={3} position={[0, -0.12, 0]}>
        <meshPhysicalMaterial color="#181C24" metalness={0.55} roughness={0.42} />
      </RoundedBox>

      {/* Rescue Truck Chassis */}
      <group position={[-0.75, 0.22, 0]}>
        <RoundedBox args={[1.76, 0.18, 0.96]} radius={0.03} smoothness={3} position={[-0.25, 0, 0]}>
          <meshPhysicalMaterial color="#334155" metalness={0.85} roughness={0.26} />
        </RoundedBox>
        <RoundedBox args={[0.66, 0.68, 0.92]} radius={0.06} smoothness={4} position={[0.85, 0.25, 0]}>
          <meshPhysicalMaterial color="#F1F5F9" metalness={0.45} roughness={0.18} clearcoat={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.04, 0.3, 0.78]} radius={0.015} smoothness={2} position={[1.18, 0.36, 0]}>
          <meshPhysicalMaterial
            color="#38BDF8"
            emissive="#0284C7"
            emissiveIntensity={0.4}
            roughness={0.06}
            clearcoat={1}
          />
        </RoundedBox>
        <mesh position={[0.85, 0.64, 0]}>
          <cylinderGeometry args={[0.09, 0.11, 0.12, 18]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.95} />
        </mesh>
        <pointLight ref={beaconRef} position={[0.85, 0.8, 0]} color="#F59E0B" distance={2} />

        {/* 30 kW Mobile Battery-to-Battery Charger Pod */}
        <RoundedBox args={[1.26, 0.68, 0.78]} radius={0.05} smoothness={4} position={[-0.28, 0.44, 0]}>
          <meshPhysicalMaterial color="#E57E38" metalness={0.78} roughness={0.22} clearcoat={0.7} />
        </RoundedBox>
        <RoundedBox args={[0.82, 0.22, 0.03]} radius={0.015} smoothness={2} position={[-0.28, 0.48, 0.4]}>
          <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.8} />
        </RoundedBox>

        {[
          [-0.78, -0.16, 0.48],
          [-0.78, -0.16, -0.48],
          [0.85, -0.16, 0.48],
          [0.85, -0.16, -0.48],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.14, 20]} />
            <meshPhysicalMaterial color="#090D16" roughness={0.75} metalness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Stranded EV Receiving DC Fast Boost (with Wheels, Windshield & Headlights) */}
      <group position={[1.28, 0.2, 0]}>
        <RoundedBox args={[1.18, 0.4, 0.8]} radius={0.06} smoothness={4} position={[0, 0.14, 0]}>
          <meshPhysicalMaterial color="#3B82F6" metalness={0.7} roughness={0.18} clearcoat={0.95} />
        </RoundedBox>
        <RoundedBox args={[0.64, 0.24, 0.68]} radius={0.05} smoothness={4} position={[-0.04, 0.42, 0]}>
          <meshPhysicalMaterial color="#60A5FA" metalness={0.65} roughness={0.16} clearcoat={0.95} />
        </RoundedBox>
        {/* Front & Rear Tinted Cabin Glass */}
        <RoundedBox args={[0.04, 0.18, 0.6]} radius={0.01} smoothness={2} position={[0.29, 0.42, 0]} rotation={[0, 0, -0.22]}>
          <meshPhysicalMaterial color="#0F172A" metalness={0.3} roughness={0.08} clearcoat={1} />
        </RoundedBox>
        <RoundedBox args={[0.04, 0.16, 0.58]} radius={0.01} smoothness={2} position={[-0.36, 0.42, 0]} rotation={[0, 0, 0.22]}>
          <meshPhysicalMaterial color="#0F172A" metalness={0.3} roughness={0.08} clearcoat={1} />
        </RoundedBox>
        {/* Twin Headlights */}
        {[-0.24, 0.24].map((hz, idx) => (
          <RoundedBox key={idx} args={[0.03, 0.09, 0.14]} radius={0.01} smoothness={2} position={[0.59, 0.16, hz]}>
            <meshStandardMaterial color="#FEF08A" emissive="#FEF08A" emissiveIntensity={1.1} />
          </RoundedBox>
        ))}
        {/* 4 EV Wheels + Silver Alloy Rims */}
        {[
          [-0.36, -0.1, 0.4],
          [-0.36, -0.1, -0.4],
          [0.36, -0.1, 0.4],
          [0.36, -0.1, -0.4],
        ].map((pos, idx) => (
          <group key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.16, 0.11, 20]} />
              <meshPhysicalMaterial color="#090D16" roughness={0.78} metalness={0.2} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.085, 0.085, 0.12, 16]} />
              <meshPhysicalMaterial color="#CBD5E1" metalness={0.94} roughness={0.14} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Curved HV DC Rescue Cable & Energy Pulse */}
      <mesh geometry={cableGeo}>
        <meshPhysicalMaterial color="#F59E0B" metalness={0.45} roughness={0.3} clearcoat={0.5} />
      </mesh>
      <mesh ref={chargePulseRef} position={[0.2, 0.14, 0.2]}>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1.1} />
      </mesh>
    </group>
  );
}

function ActiveProductScene({ activeId }) {
  const groupRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {activeId === 'solar-ev-charger' && <SolarEvStationModel reducedMotion={reducedMotion} />}
        {activeId === 'home-inverter' && <HomeInverterModel reducedMotion={reducedMotion} />}
        {activeId === 'generator' && <CleanGeneratorModel reducedMotion={reducedMotion} />}
        {activeId === 'highway-charger' && <HighwayRescueModel reducedMotion={reducedMotion} />}
      </group>
      <ContactShadows
        key={activeId}
        position={[0, -0.58, 0]}
        opacity={0.46}
        scale={6.4}
        blur={2.2}
        far={2.6}
        frames={1}
        resolution={256}
        color="#020617"
      />
    </group>
  );
}

export default function EnergySystems3D({ activeId = 'solar-ev-charger' }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 1.55, 4.85], fov: 40 }}
      fallbackLabel="Loading 3D second-life energy system..."
    >
      <StudioLighting3D sparkleCount={12} sparkleColor="#E57E38" sparkleScale={[5.0, 2.8, 3.6]} />
      <ActiveProductScene activeId={activeId} />
      <OrbitControls
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.5}
        maxDistance={7.5}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
