"use client";

import { useState, useCallback, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { NodeGraph } from "./NodeGraph";
import { NodeOverlay } from "./overlays/NodeOverlay";
import type { NodeDef } from "./types";

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { error: string | null }
> {
  state = { error: null };
  static getDerivedStateFromError(e: Error) {
    return { error: e.message };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="fixed inset-0 bg-black flex items-center justify-center text-center p-8">
          <div className="space-y-3 border border-red-900/50 p-6 max-w-lg">
            <p className="font-mono text-xs uppercase tracking-widest text-red-400">Scene error</p>
            <p className="font-mono text-[10px] text-red-400/70 break-all">{this.state.error}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function SceneCanvas() {
  const [selectedNode, setSelectedNode] = useState<NodeDef | null>(null);

  const handleSelect = useCallback((node: NodeDef) => {
    setSelectedNode(node);
  }, []);

  const handleDeselect = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return (
    <div className="fixed inset-0 bg-black">
      <SceneErrorBoundary>
        <Canvas
          camera={{ position: [0, 1, 17], fov: 68 }}
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 2]}
          style={{ background: "#04000a" }}
        >
          <NodeGraph
            selectedId={selectedNode?.id ?? null}
            onSelect={handleSelect}
            onDeselect={handleDeselect}
          />
        </Canvas>
      </SceneErrorBoundary>

      {/* CSS vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.75) 100%)",
        }}
      />

      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 transition-opacity duration-500 ${selectedNode ? "opacity-0" : "opacity-100"}`}
      >
        Click any node to explore · Drag to orbit · Scroll to zoom
      </div>

      <NodeOverlay node={selectedNode} onClose={handleDeselect} />
    </div>
  );
}
