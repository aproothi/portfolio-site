"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { FallbackLayout } from "@/components/FallbackLayout";

function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center" style={{ background: "#04000a" }}>
      <div className="flex flex-col items-center gap-6">
        <div
          className="w-10 h-10 border border-purple-700/60 flex items-center justify-center"
          style={{ boxShadow: "0 0 18px rgba(102,0,204,0.35)" }}
        >
          <span className="font-mono text-xs font-bold text-purple-400 tracking-tight">AP</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-1 h-1 rounded-full bg-purple-600/70 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-purple-900/80">
            Initializing
          </span>
        </div>
      </div>
    </div>
  );
}

const SceneCanvas = dynamic(
  () => import("@/components/scene/SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false, loading: () => <LoadingScreen /> }
);

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function isMobile(): boolean {
  return window.innerWidth < 768;
}

export function SceneWrapper() {
  const [ready, setReady] = useState(false);
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    setUse3D(hasWebGL() && !isMobile());
    setReady(true);
  }, []);

  if (!ready) return <LoadingScreen />;

  return use3D ? <SceneCanvas /> : <FallbackLayout />;
}
