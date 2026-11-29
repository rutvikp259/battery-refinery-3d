import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ViewportCanvas from './ViewportCanvas';

function PouchCellModel() {
  return (
    <group rotation={[0.25, -0.35, 0.08]}>
      {/* Aluminium-laminate flexible pouch body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.0, 2.55, 0.24]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.75} roughness={0.32} />
      </mesh>
      {/* Crimped pouch edge rim */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.14, 2.68, 0.06]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.65} roughness={0.4} />
      </mesh>
      {/* Positive Aluminium Tab */}
      <mesh position={[-0.45, 1.48, 0]}>
        <boxGeometry args={[0.34, 0.36, 0.05]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Negative Copper Tab */}
      <mesh position={[0.45, 1.48, 0]}>
        <boxGeometry args={[0.34, 0.36, 0.05]} />
        <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Clean accent label strip */}
      <mesh position={[0, -0.1, 0.13]}>
        <boxGeometry args={[1.4, 0.75, 0.02]} />
        <meshStandardMaterial color="#0B3048" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.1, 0.145]}>
        <boxGeometry args={[1.1, 0.12, 0.01]} />
        <meshStandardMaterial color="#B9F12F" emissive="#B9F12F" emissiveIntensity={0.25} />
      </mesh>
    </group>
  );
}

function CylindricalPackModel() {
  const offsets = [
    [-0.58, -0.35], [0, -0.35], [0.58, -0.35],
    [-0.29, 0.25], [0.29, 0.25],
  ];

  return (
    <group rotation={[0.25, -0.45, 0]}>
      {/* Base holder frame */}
      <mesh position={[0, -0.82, -0.05]}>
        <boxGeometry args={[2.0, 0.16, 1.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.6} />
      </mesh>
      {/* 18650 Cylindrical Cells with natural cooling air gaps */}
      {offsets.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.24, 1.55, 28]} />
            <meshStandardMaterial color="#3B82F6" metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.1, 0.12, 0.07, 20]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
      {/* Spot-welded Nickel Busbar Strip */}
      <mesh position={[0, 0.85, -0.05]}>
        <boxGeometry args={[1.55, 0.04, 0.8]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function TwoWheelerModuleModel() {
  const cols = [-0.65, -0.22, 0.22, 0.65];
  const rows = [-0.35, 0.1, 0.55];

  return (
    <group rotation={[0.28, -0.4, 0]}>
      {/* Rigid Aluminium Module Tray */}
      <mesh position={[0, -0.75, 0.1]}>
        <boxGeometry args={[2.1, 0.16, 1.55]} />
        <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
      </mesh>
      {/* Dense cell matrix inside 2W pack */}
      {cols.map((x, ci) =>
        rows.map((z, ri) => (
          <mesh key={`${ci}-${ri}`} position={[x, -0.02, z]}>
            <cylinderGeometry args={[0.17, 0.17, 1.32, 20]} />
            <meshStandardMaterial color="#0EA5E9" metalness={0.5} roughness={0.35} />
          </mesh>
        ))
      )}
      {/* Top Busbar Collector Plate */}
      <mesh position={[0, 0.68, 0.1]}>
        <boxGeometry args={[1.85, 0.06, 1.25]} />
        <meshStandardMaterial color="#B9F12F" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  );
}

function PrismaticEVModel() {
  const cellPositions = [-0.72, -0.24, 0.24, 0.72];

  return (
    <group rotation={[0.24, -0.5, 0]}>
      {/* End compression plates */}
      <mesh position={[-1.02, 0, 0]}>
        <boxGeometry args={[0.1, 1.55, 1.5]} />
        <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[1.02, 0, 0]}>
        <boxGeometry args={[0.1, 1.55, 1.5]} />
        <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Rigid Prismatic Aluminium Cans */}
      {cellPositions.map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.42, 1.48, 1.38]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.75} roughness={0.28} />
          </mesh>
          {/* Positive & Negative Bolted Terminals */}
          <mesh position={[0, 0.8, -0.4]}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 18]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.8, 0.4]}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 18]} />
            <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Heavy Bolted Copper Busbars */}
      <mesh position={[-0.24, 0.88, -0.4]}>
        <boxGeometry args={[1.45, 0.05, 0.22]} />
        <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0.24, 0.88, 0.4]}>
        <boxGeometry args={[1.45, 0.05, 0.22]} />
        <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

function BusBatteryPackModel() {
  const modules = [-0.95, 0, 0.95];

  return (
    <group rotation={[0.25, -0.45, 0]}>
      {/* Heavy Steel Tray Chassis */}
      <mesh position={[0, -0.62, 0]}>
        <boxGeometry args={[3.1, 0.2, 1.9]} />
        <meshStandardMaterial color="#1E293B" metalness={0.75} roughness={0.35} />
      </mesh>
      {/* Large Format P-Cell / Prismatic Bus Modules */}
      {modules.map((x, idx) => (
        <group key={idx} position={[x, 0.08, 0]}>
          <mesh>
            <boxGeometry args={[0.82, 1.15, 1.58]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.62, 0]}>
            <boxGeometry args={[0.72, 0.08, 1.4]} />
            <meshStandardMaterial color="#22C55E" roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* Main High-Voltage Busbar Link */}
      <mesh position={[0, 0.74, 0.45]}>
        <boxGeometry args={[2.4, 0.07, 0.22]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

function CellStage({ activeId }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      {activeId === 'mobile' && <PouchCellModel />}
      {activeId === 'laptop' && <CylindricalPackModel />}
      {activeId === 'two-wheeler' && <TwoWheelerModuleModel />}
      {activeId === 'four-wheeler' && <PrismaticEVModel />}
      {activeId === 'bus' && <BusBatteryPackModel />}
    </group>
  );
}

export default function BatteryTypes3D({ activeId = 'mobile' }) {
  return (
    <ViewportCanvas
      camera={{ position: [0.3, 0.8, 4.3], fov: 42 }}
      fallbackLabel="Loading 3D cell format..."
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-4, 2, -4]} intensity={0.8} color="#BAE6FD" />
      <CellStage activeId={activeId} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </ViewportCanvas>
  );
}
