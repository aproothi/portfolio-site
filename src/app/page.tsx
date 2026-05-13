"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(
  () => import("@/components/scene/SceneCanvas").then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 animate-pulse">
          Initializing
        </span>
      </div>
    ),
  }
);

export default function Home() {
  return <SceneCanvas />;
}
