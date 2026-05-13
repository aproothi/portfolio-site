"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Floating wireframe octahedra scattered through the scene
const OCTA_DATA: [number, number, number, number, number][] = [
  [-18, 7, -20, 0.35, 0.4],
  [15, -5, -18, 0.5, -0.3],
  [-12, -8, -25, 0.28, 0.6],
  [20, 8, -22, 0.4, -0.5],
  [-20, 2, -15, 0.22, 0.35],
  [10, 12, -30, 0.45, 0.2],
  [-5, -12, -20, 0.3, -0.45],
  [18, -10, -28, 0.38, 0.55],
  [-15, 10, -35, 0.25, -0.25],
  [5, -8, -15, 0.18, 0.7],
  [22, 3, -18, 0.32, -0.6],
  [-8, 14, -22, 0.42, 0.3],
];

function FloatingOctahedra() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const speed = 0.15 + (i % 4) * 0.07;
      const phase = i * 0.9;
      mesh.rotation.x = t * speed + phase;
      mesh.rotation.y = t * speed * 0.7 + phase;
      mesh.position.y = mesh.userData.baseY + Math.sin(t * 0.3 + phase) * 0.4;
    });
  });

  return (
    <>
      {OCTA_DATA.map(([x, y, z, r], i) => (
        <mesh
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={[x, y, z]}
          userData={{ baseY: y }}
        >
          <octahedronGeometry args={[r, 0]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#6622aa" : i % 3 === 1 ? "#441188" : "#331166"}
            wireframe
            transparent
            opacity={0.08 + (i % 3) * 0.03}
          />
        </mesh>
      ))}
    </>
  );
}

// Thin rotating torus rings
const TORUS_DATA: [number, number, number, number, number, string][] = [
  [-16, 4, -22, 2.2, 0.04, "#6600cc"],
  [17, -3, -26, 3.0, 0.05, "#440099"],
  [-6, -10, -18, 1.6, 0.035, "#8833dd"],
  [12, 9, -32, 2.5, 0.04, "#550088"],
  [-20, -6, -30, 1.8, 0.03, "#7722bb"],
];

function TorusRings() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const speed = 0.08 + i * 0.03;
      mesh.rotation.x = t * speed;
      mesh.rotation.z = t * speed * 0.6 + i;
    });
  });

  return (
    <>
      {TORUS_DATA.map(([x, y, z, outerR, tubeR, color], i) => (
        <mesh
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={[x, y, z]}
        >
          <torusGeometry args={[outerR, tubeR, 8, 40]} />
          <meshBasicMaterial
            color={color as string}
            transparent
            opacity={0.12}
            wireframe={false}
          />
        </mesh>
      ))}
    </>
  );
}

// Dense purple/white particle cloud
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
      // purple to white gradient
      col[i * 3 + 0] = 0.5 + t * 0.5;
      col[i * 3 + 1] = 0.1 + t * 0.3;
      col[i * 3 + 2] = 0.7 + t * 0.3;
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

// Substantial nebula clouds — visible blobs of colour
const NEBULAE: [number, number, number, number, string][] = [
  [-24, 10, -40, 18, "#1a0040"],
  [22, -8, -45, 22, "#0d0030"],
  [4, 20, -55, 24, "#140035"],
  [-12, -18, -35, 16, "#1e0044"],
  [30, 14, -38, 14, "#10002e"],
];

function NebulaClouds() {
  return (
    <>
      {NEBULAE.map(([x, y, z, r, color], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 12, 12]} />
          <meshBasicMaterial
            color={color as string}
            transparent
            opacity={0.04}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}

// Holographic floor grid
function FloorGrid() {
  const geo = useMemo(() => new THREE.GridHelper(100, 24, "#220044", "#110022"), []);
  return <primitive object={geo} position={[0, -12, -8]} />;
}

// Faint vertical grid far in the back
function BackWallGrid() {
  const geo = useMemo(() => {
    const g = new THREE.GridHelper(80, 16, "#220066", "#110033");
    g.rotation.x = Math.PI / 2;
    return g;
  }, []);
  return <primitive object={geo} position={[0, 0, -55]} />;
}

export function Decorations() {
  return (
    <>
      <NebulaClouds />
      <ParticleField />
      <FloatingOctahedra />
      <TorusRings />
      <FloorGrid />
      <BackWallGrid />
    </>
  );
}
