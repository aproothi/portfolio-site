"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { NodeDef } from "../types";
import { HeroContent } from "./HeroContent";
import { ProjectsContent } from "./ProjectsContent";
import { ProjectContent } from "./ProjectContent";
import { AboutContent } from "./AboutContent";
import { ContactContent } from "./ContactContent";

interface Props {
  node: NodeDef | null;
  onClose: () => void;
}

const TITLES: Record<string, string> = {
  hero: "Identity",
  "projects-hub": "Projects",
  about: "About",
  contact: "Contact",
};

function OverlayContent({ node }: { node: NodeDef }) {
  if (node.id === "hero") return <HeroContent />;
  if (node.id === "projects-hub") return <ProjectsContent />;
  if (node.id === "about") return <AboutContent />;
  if (node.id === "contact") return <ContactContent />;
  if (node.type === "project") {
    const slug = node.id.replace("project-", "");
    return <ProjectContent slug={slug} />;
  }
  return null;
}

export function NodeOverlay({ node, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const title =
    node?.type === "project"
      ? node.label
      : node
        ? (TITLES[node.id] ?? node.label)
        : "";

  return (
    <div
      className={`
        fixed inset-0 z-50 flex items-center justify-center
        transition-all duration-300
        ${node ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* panel */}
      <div
        className={`
          relative z-10 w-full max-w-2xl mx-4
          bg-background/95 border border-purple-500/30
          transition-all duration-300
          ${node ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}
        `}
        style={{ boxShadow: "0 0 40px rgba(140,60,255,0.1), 0 0 1px rgba(160,80,255,0.4)" }}
      >
        {/* header bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400/60">
              {node?.type ?? ""}
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
              {title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>

        {/* content */}
        <div className="px-5 py-6 max-h-[70vh] overflow-y-auto">
          {node && <OverlayContent node={node} />}
        </div>

        {/* bottom scan-line decoration */}
        <div className="px-5 py-2 border-t border-border flex items-center gap-2">
          <div className="h-px flex-1 bg-gradient-to-r from-purple-500/30 to-transparent" />
          <span className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground/30">
            ESC to close
          </span>
        </div>
      </div>
    </div>
  );
}
