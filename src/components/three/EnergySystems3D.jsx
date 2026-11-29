import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

function SolarEvStationModel() {
  const pulseRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      const cycle = (t * 0.7) % 1;
      pulseRef.current.position.x = -0.35 + cycle * 1.15;
      pulseRef.current.position.y = 0.05 + Math.sin(cycle * Math.PI) * 0.12;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Ground Pad */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[3.4, 0.14, 2.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>

      {/* Support Pillars */}
      <mesh position={[-0.9, 0.75, -0.5]}>
        <boxGeometry args={[0.12, 1.6, 0.12]} />
        <meshStandardMaterial color="#64748B" metalness={0.7} />
      </mesh>
      <mesh position={[0.1, 0.75, -0.5]}>
        <boxGeometry args={[0.12, 1.6, 0.12]} />
        <meshStandardMaterial color="#64748B" metalness={0.7} />
      </mesh>

      {/* Tilted Solar Canopy */}
      <group position={[-0.4, 1.58, -0.1]} rotation={[0.28, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.1, 0.08, 1.35]} />
          <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[1.95, 0.02, 1.2]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#1D4ED8"
            emissiveIntensity={0.35}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Second-Life Battery Cabinet */}
      <mesh position={[-0.4, 0.45, -0.15]}>
        <boxGeometry args={[0.78, 0.95, 0.6]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[-0.4, 0.62, 0.16]}>
        <boxGeometry args={[0.52, 0.14, 0.03]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} />
      </mesh>

      {/* EV Charger Pedestal */}
      <mesh position={[0.88, 0.48, 0.15]}>
        <boxGeometry args={[0.38, 1.0, 0.34]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0.88, 0.74, 0.33]}>
        <boxGeometry args={[0.24, 0.18, 0.03]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.9} />
      </mesh>

      {/* Conduit & Energy Pulse */}
      <mesh position={[0.24, 0.03, 0]}>
        <boxGeometry args={[1.25, 0.06, 0.08]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      <mesh ref={pulseRef} position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.08, 14, 14]} />
        <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function HomeInverterModel() {
  const barRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (barRef.current) {
      barRef.current.scale.x = 0.75 + Math.sin(t * 2.6) * 0.25;
    }
  });

  return (
    <group position={[0, -0.15, 0]}>
      {/* Wall Backing Panel */}
      <mesh position={[0, 0.25, -0.35]}>
        <boxGeometry args={[2.9, 2.0, 0.14]} />
        <meshStandardMaterial color="#1E293B" roughness={0.7} />
      </mesh>

      {/* 1 kW Wall-Mounted Lithium Inverter Body */}
      <mesh position={[-0.25, 0.3, -0.08]}>
        <boxGeometry args={[1.15, 1.35, 0.36]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.35} roughness={0.28} />
      </mesh>

      {/* Accent Side Stripe & SOC Display */}
      <mesh position={[-0.25, 0.65, 0.11]}>
        <boxGeometry args={[0.84, 0.34, 0.03]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      <mesh ref={barRef} position={[-0.25, 0.65, 0.13]}>
        <boxGeometry args={[0.64, 0.1, 0.02]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.9} />
      </mesh>

      {/* Bottom Cell Pack Vent Grille */}
      <mesh position={[-0.25, -0.08, 0.11]}>
        <boxGeometry args={[0.84, 0.42, 0.03]} />
        <meshStandardMaterial color="#334155" metalness={0.5} />
      </mesh>

      {/* Auxiliary Loads: CCTV Camera + Wi-Fi Beacon */}
      <group position={[0.85, 0.65, -0.1]}>
        <mesh>
          <boxGeometry args={[0.32, 0.2, 0.22]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.12, 16]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.6} />
        </mesh>
      </group>

      <group position={[0.85, -0.05, -0.1]}>
        <mesh>
          <boxGeometry args={[0.42, 0.16, 0.3]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.12, 0.22, -0.06]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshStandardMaterial color="#CBD5E1" />
        </mesh>
        <mesh position={[0.12, 0.22, -0.06]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshStandardMaterial color="#CBD5E1" />
        </mesh>
      </group>
    </group>
  );
}

function CleanGeneratorModel() {
  const fanRef = useRef(null);

  useFrame((_, delta) => {
    if (fanRef.current) {
      fanRef.current.rotation.z -= delta * 3.8;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Skid Base */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[3.2, 0.18, 1.75]} />
        <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Main 50-100 KVA Container Enclosure */}
      <mesh position={[0, 0.68, 0]}>
        <boxGeometry args={[2.8, 1.35, 1.45]} />
        <meshStandardMaterial color="#1E293B" metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Glowing Second-Life Rack Modules Window */}
      <mesh position={[-0.42, 0.68, 0.74]}>
        <boxGeometry args={[1.4, 0.88, 0.03]} />
        <meshStandardMaterial color="#09131C" />
      </mesh>
      {[-0.82, -0.42, -0.02].map((rx, idx) => (
        <mesh key={idx} position={[rx, 0.68, 0.76]}>
          <boxGeometry args={[0.3, 0.72, 0.03]} />
          <meshStandardMaterial color="#22C55E" emissive="#16A34A" emissiveIntensity={0.45} />
        </mesh>
      ))}

      {/* Cooling Fan Assembly (zero diesel exhaust!) */}
      <group position={[0.78, 0.68, 0.74]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.06, 24]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <group ref={fanRef} position={[0, 0, 0.04]}>
          <mesh>
            <boxGeometry args={[0.62, 0.1, 0.03]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.7} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.62, 0.1, 0.03]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Top Clean Output Busbar Indicator */}
      <mesh position={[0, 1.42, 0]}>
        <boxGeometry args={[1.8, 0.12, 0.36]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function HighwayRescueModel() {
  const chargePulseRef = useRef(null);
  const beaconRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (chargePulseRef.current) {
      const p = (t * 0.9) % 1;
      chargePulseRef.current.position.x = -0.15 + p * 1.15;
    }
    if (beaconRef.current) {
      beaconRef.current.intensity = 1 + Math.sin(t * 7) * 0.8;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Highway Road Segment */}
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[4.2, 0.12, 2.0]} />
        <meshStandardMaterial color="#1E293B" roughness={0.8} />
      </mesh>

      {/* Rescue Truck Chassis */}
      <group position={[-0.75, 0.22, 0]}>
        {/* Flatbed */}
        <mesh position={[-0.25, 0, 0]}>
          <boxGeometry args={[1.75, 0.18, 0.95]} />
          <meshStandardMaterial color="#334155" metalness={0.5} />
        </mesh>
        {/* Cab */}
        <mesh position={[0.85, 0.25, 0]}>
          <boxGeometry args={[0.65, 0.68, 0.92]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
        </mesh>
        {/* Windshield */}
        <mesh position={[1.18, 0.36, 0]}>
          <boxGeometry args={[0.03, 0.3, 0.78]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.35} />
        </mesh>
        {/* Top Beacon */}
        <mesh position={[0.85, 0.64, 0]}>
          <cylinderGeometry args={[0.09, 0.11, 0.12, 16]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.9} />
        </mesh>
        <pointLight ref={beaconRef} position={[0.85, 0.8, 0]} color="#F59E0B" distance={2} />

        {/* 30 kW Mobile Battery-to-Battery Charger Pod on Flatbed */}
        <mesh position={[-0.28, 0.44, 0]}>
          <boxGeometry args={[1.25, 0.68, 0.78]} />
          <meshStandardMaterial color="#EA580C" metalness={0.35} roughness={0.35} />
        </mesh>
        <mesh position={[-0.28, 0.48, 0.4]}>
          <boxGeometry args={[0.82, 0.22, 0.03]} />
          <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.75} />
        </mesh>

        {/* Wheels */}
        {[
          [-0.78, -0.16, 0.48],
          [-0.78, -0.16, -0.48],
          [0.85, -0.16, 0.48],
          [0.85, -0.16, -0.48],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.14, 16]} />
            <meshStandardMaterial color="#090D16" roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Stranded EV Receiving 30 kW Boost */}
      <group position={[1.28, 0.2, 0]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.1, 0.44, 0.78]} />
          <meshStandardMaterial color="#3B82F6" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0.05, 0.44, 0]}>
          <boxGeometry args={[0.62, 0.24, 0.68]} />
          <meshStandardMaterial color="#60A5FA" metalness={0.45} roughness={0.3} />
        </mesh>
      </group>

      {/* Rescue DC Charging Cable & Pulse */}
      <mesh position={[0.42, 0.12, 0.2]}>
        <boxGeometry args={[1.15, 0.05, 0.05]} />
        <meshStandardMaterial color="#F59E0B" />
      </mesh>
      <mesh ref={chargePulseRef} position={[0.2, 0.14, 0.2]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function ActiveProductScene({ activeId }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {activeId === 'solar-ev-charger' && <SolarEvStationModel />}
      {activeId === 'home-inverter' && <HomeInverterModel />}
      {activeId === 'generator' && <CleanGeneratorModel />}
      {activeId === 'highway-charger' && <HighwayRescueModel />}
    </group>
  );
}

export default function EnergySystems3D({ activeId = 'solar-ev-charger' }) {
  return (
    <ViewportCanvas
      camera={{ position: [0, 1.5, 4.4], fov: 40 }}
      fallbackLabel="Loading 3D second-life energy system..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 6]} intensity={1.75} color="#ffffff" />
      <directionalLight position={[-4, 3, -5]} intensity={0.75} color="#BAE6FD" />
      <ActiveProductScene activeId={activeId} />
      <OrbitControls
        enableZoom={true}
        minDistance={2.5}
        maxDistance={7.5}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </ViewportCanvas>
  );
}
