"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Billboard } from "@react-three/drei";
import * as THREE from "three";
import type { NodeDef, NodeType } from "./types";

const SIZES: Record<NodeType, [number, number]> = {
  hero: [3.4, 1.9],
  hub: [2.6, 1.4],
  project: [2.2, 1.25],
  about: [2.4, 1.4],
  contact: [2.2, 1.25],
};

interface Props {
  node: NodeDef;
  isSelected: boolean;
  overlayOpen: boolean;
  phase: number;
  onClick: () => void;
}

export function FloatingNode({ node, isSelected, overlayOpen, phase, onClick }: Props) {
  const groupRef = useRef<THREE.Group>(null!);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null!);
  const [hovered, setHovered] = useState(false);
  const [w, h] = SIZES[node.type];
  const baseY = node.position[1];

  const fillGeo = useMemo(() => new THREE.PlaneGeometry(w, h), [w, h]);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(fillGeo), [fillGeo]);
  const glowGeo = useMemo(() => new THREE.PlaneGeometry(w + 0.5, h + 0.5), [w, h]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.position.y = baseY + Math.sin(t * 0.38 + phase) * 0.14;
    groupRef.current.rotation.y = Math.sin(t * 0.22 + phase * 1.4) * 0.05;
    groupRef.current.rotation.x = Math.sin(t * 0.17 + phase * 0.9) * 0.025;

    if (glowMatRef.current && node.type === "hero" && !isSelected && !hovered) {
      glowMatRef.current.opacity = 0.18 + Math.sin(t * 1.1 + phase) * 0.10;
    }
  });

  const borderColor = isSelected ? "#ffffff" : hovered ? "#ee99ff" : "#bb66ff";
  const borderOpacity = 1.0;
  const fillOpacity = isSelected ? 0.95 : hovered ? 0.90 : 0.80;
  const glowOpacity = isSelected ? 0.35 : hovered ? 0.28 : 0.18;
  const labelColor = isSelected || hovered ? "#fff" : "#ddbbff";

  return (
    <group
      ref={groupRef}
      position={[node.position[0], node.position[1], node.position[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
    >
      {/* panel geometry inside Billboard so it faces camera */}
      <Billboard>
        {/* outer glow halo */}
        <mesh geometry={glowGeo} renderOrder={0}>
          <meshBasicMaterial
            ref={glowMatRef}
            color="#6600cc"
            transparent
            opacity={glowOpacity}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* panel fill */}
        <mesh geometry={fillGeo} renderOrder={1}>
          <meshBasicMaterial
            color="#110028"
            transparent
            opacity={fillOpacity}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* border */}
        <lineSegments geometry={edgesGeo} renderOrder={2}>
          <lineBasicMaterial
            color={borderColor}
            transparent
            opacity={borderOpacity}
          />
        </lineSegments>
      </Billboard>

      {/* labels hidden while overlay is open so they don't bleed through */}
      {!overlayOpen && (
        <Html
          center
          distanceFactor={18}
          position={[0, node.sublabel ? h * 0.18 : 0, 0.1]}
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: node.type === "hero" ? 11 : 9,
              fontWeight: node.type === "hero" ? 700 : 500,
              color: labelColor,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              maxWidth: node.type === "hero" ? 140 : node.type === "hub" ? 110 : 90,
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {node.label}
          </div>
        </Html>
      )}

      {!overlayOpen && node.sublabel && (
        <Html
          center
          distanceFactor={18}
          position={[0, -h * 0.22, 0.1]}
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 7,
              color: hovered ? "#cc88ff" : "#553377",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
              maxWidth: node.type === "hero" ? 140 : node.type === "hub" ? 110 : 90,
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {node.sublabel}
          </div>
        </Html>
      )}
    </group>
  );
}
