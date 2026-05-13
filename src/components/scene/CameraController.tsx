"use client";

import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { NodeDef } from "./types";

const DEFAULT_EYE = new THREE.Vector3(0, 1, 17);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.5, 0);

interface Props {
  selectedNode: NodeDef | null;
}

export function CameraController({ selectedNode }: Props) {
  const controlsRef = useRef<OrbitControlsImpl>(null!);
  const { camera } = useThree();
  const targetEye = useRef(DEFAULT_EYE.clone());
  const targetLookAt = useRef(DEFAULT_TARGET.clone());
  const currentLookAt = useRef(DEFAULT_TARGET.clone());
  const flying = useRef(false);

  useEffect(() => {
    if (selectedNode) {
      flying.current = true;
      if (controlsRef.current) controlsRef.current.enabled = false;
      const [nx, ny, nz] = selectedNode.position;
      targetEye.current.set(nx, ny, nz + 10);
      targetLookAt.current.set(nx, ny, nz);
    } else {
      flying.current = true;
      targetEye.current.copy(DEFAULT_EYE);
      targetLookAt.current.copy(DEFAULT_TARGET);
    }
  }, [selectedNode]);

  useFrame(() => {
    if (!flying.current) return;

    camera.position.lerp(targetEye.current, 0.05);
    currentLookAt.current.lerp(targetLookAt.current, 0.05);
    camera.lookAt(currentLookAt.current);

    if (camera.position.distanceTo(targetEye.current) < 0.08) {
      flying.current = false;
      if (!selectedNode && controlsRef.current) {
        controlsRef.current.target.copy(currentLookAt.current);
        controlsRef.current.enabled = true;
        controlsRef.current.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      autoRotate
      autoRotateSpeed={0.35}
      enableZoom
      zoomSpeed={0.3}
      minDistance={8}
      maxDistance={35}
      enablePan={false}
      minPolarAngle={Math.PI / 5}
      maxPolarAngle={Math.PI * 0.72}
    />
  );
}
