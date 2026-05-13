"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ── Planets ──────────────────────────────────────────────────────────────────

interface PlanetProps {
  position: [number, number, number];
  radius: number;
  color: string;
  atmosphereColor: string;
  ring?: { color: string; innerR: number; outerR: number; tilt: [number, number, number] };
  rotationSpeed?: number;
}

function Planet({ position, radius, color, atmosphereColor, ring, rotationSpeed = 0.05 }: PlanetProps) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * rotationSpeed;
  });

  return (
    <group position={position} ref={ref}>
      {/* body */}
      <mesh>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* atmosphere glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.18, 16, 16]} />
        <meshBasicMaterial color={atmosphereColor} transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>
      {/* ring */}
      {ring && (
        <mesh rotation={ring.tilt}>
          <ringGeometry args={[ring.innerR, ring.outerR, 80]} />
          <meshBasicMaterial color={ring.color} transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

// ── Comets ───────────────────────────────────────────────────────────────────

interface CometProps {
  position: [number, number, number];
  tailRotation: [number, number, number];
}

function Comet({ position, tailRotation }: CometProps) {
  const ref = useRef<THREE.Group>(null!);
  const basePos = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * 0.12;
    ref.current.position.x = basePos.x + Math.sin(t) * 1.5;
    ref.current.position.y = basePos.y + Math.cos(t * 0.7) * 0.8;
  });

  return (
    <group ref={ref} position={position}>
      {/* nucleus */}
      <mesh>
        <sphereGeometry args={[0.18, 10, 10]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* inner bright tail */}
      <mesh rotation={tailRotation} position={[0, 0, 0]}>
        <coneGeometry args={[0.06, 3.5, 8]} />
        <meshBasicMaterial color="#ccaaff" transparent opacity={0.45} />
      </mesh>
      {/* outer diffuse tail */}
      <mesh rotation={tailRotation} position={[0, 0, 0]}>
        <coneGeometry args={[0.18, 5.0, 8]} />
        <meshBasicMaterial color="#7744cc" transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

// ── Nebulae ───────────────────────────────────────────────────────────────────

function Nebula({ position, radius, color, secondaryColor }: {
  position: [number, number, number];
  radius: number;
  color: string;
  secondaryColor: string;
}) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[radius, 10, 10]} />
        <meshBasicMaterial color={color} transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius * 0.65, 8, 8]} />
        <meshBasicMaterial color={secondaryColor} transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

// ── Particle field ────────────────────────────────────────────────────────────

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);

  const { positions, colors } = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 55 - 15;
      const t = Math.random();
      col[i * 3 + 0] = 0.4 + t * 0.4;
      col[i * 3 + 1] = 0.05 + t * 0.2;
      col[i * 3 + 2] = 0.6 + t * 0.3;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.3} sizeAttenuation depthWrite={false} />
    </points>
  );
}

// ── Grids ─────────────────────────────────────────────────────────────────────

function FloorGrid() {
  const geo = useMemo(() => new THREE.GridHelper(100, 24, "#220044", "#110022"), []);
  return <primitive object={geo} position={[0, -12, -8]} />;
}

// ── Scene ─────────────────────────────────────────────────────────────────────

export function Decorations() {
  return (
    <>
      <ParticleField />
      <FloorGrid />

      <Planet
        position={[-22, 7, -38]}
        radius={3.2}
        color="#1a0035"
        atmosphereColor="#5500aa"
        ring={{ color: "#7733cc", innerR: 4.2, outerR: 6.8, tilt: [1.1, 0.2, 0.3] }}
        rotationSpeed={0.03}
      />
      <Planet
        position={[25, -5, -44]}
        radius={2.0}
        color="#0d1a2e"
        atmosphereColor="#224488"
        rotationSpeed={0.06}
      />
      <Planet
        position={[-10, 14, -32]}
        radius={0.9}
        color="#2d0044"
        atmosphereColor="#8800cc"
        rotationSpeed={0.12}
      />
      <Planet
        position={[16, 12, -40]}
        radius={1.5}
        color="#1a1a00"
        atmosphereColor="#665500"
        rotationSpeed={0.04}
      />

      <Comet position={[-16, -3, -22]} tailRotation={[0, 0, Math.PI * 0.35]} />
      <Comet position={[12, 10, -28]} tailRotation={[0, 0, -Math.PI * 0.5]} />

      <Nebula position={[-24, 10, -45]} radius={16} color="#1a0040" secondaryColor="#330066" />
      <Nebula position={[22, -8, -50]} radius={20} color="#0d0030" secondaryColor="#1a0044" />
      <Nebula position={[4, 18, -55]} radius={22} color="#140035" secondaryColor="#220055" />
    </>
  );
}
