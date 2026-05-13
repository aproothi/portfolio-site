"use client";

import { useMemo } from "react";
import { Stars } from "@react-three/drei";
import { buildGraph } from "./graph-data";
import { FloatingNode } from "./FloatingNode";
import { ConnectionLines } from "./ConnectionLines";
import { CameraController } from "./CameraController";
import { Decorations } from "./Decorations";
import type { NodeDef } from "./types";

interface Props {
  selectedId: string | null;
  onSelect: (node: NodeDef) => void;
  onDeselect: () => void;
}

export function NodeGraph({ selectedId, onSelect, onDeselect }: Props) {
  const { nodes, edges } = useMemo(() => buildGraph(), []);

  const selectedNode = selectedId
    ? (nodes.find((n) => n.id === selectedId) ?? null)
    : null;

  return (
    <>
      <CameraController selectedNode={selectedNode} />

      <Stars
        radius={90}
        depth={70}
        count={5000}
        factor={4}
        saturation={0.6}
        fade
        speed={0.3}
      />

      <Decorations />

      <ambientLight intensity={0.08} />

      <ConnectionLines nodes={nodes} edges={edges} />

      {nodes.map((node, i) => (
        <FloatingNode
          key={node.id}
          node={node}
          isSelected={node.id === selectedId}
          overlayOpen={selectedId !== null}
          phase={i * 1.37}
          onClick={() => {
            if (node.id === selectedId) {
              onDeselect();
            } else {
              onSelect(node);
            }
          }}
        />
      ))}

      {/* deselect on background click */}
      <mesh position={[0, 0, -50]} onClick={onDeselect} visible={false}>
        <planeGeometry args={[500, 500]} />
        <meshBasicMaterial />
      </mesh>
    </>
  );
}
