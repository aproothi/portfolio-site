"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { NodeDef } from "./types";

interface Props {
  nodes: NodeDef[];
  edges: [string, string][];
}

export function ConnectionLines({ nodes, edges }: Props) {
  const nodeMap = useMemo(
    () => new Map(nodes.map((n) => [n.id, n])),
    [nodes]
  );

  const lineObjects = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({ color: "#441166", transparent: true, opacity: 0.85 });
    return edges
      .filter(([a, b]) => nodeMap.has(a) && nodeMap.has(b))
      .map(([a, b]) => {
        const na = nodeMap.get(a)!;
        const nb = nodeMap.get(b)!;
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...na.position),
          new THREE.Vector3(...nb.position),
        ]);
        return { key: `${a}-${b}`, obj: new THREE.Line(geo, mat) };
      });
  }, [edges, nodeMap]);

  return (
    <>
      {lineObjects.map(({ key, obj }) => (
        <primitive key={key} object={obj} />
      ))}
    </>
  );
}
