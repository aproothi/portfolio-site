import { projects } from "@/data/projects";
import type { NodeDef } from "./types";

// Project nodes fanned out to the left of the hub
const PROJECT_OFFSETS: [number, number, number][] = [
  [-5, 3.5, -2],
  [-5, -2.5, -3],
  [-6, 0.8, -5],
  [-4, -1.0, -5],
];

export function buildGraph(): { nodes: NodeDef[]; edges: [string, string][] } {
  const projectNodes: NodeDef[] = projects.map((p, i) => {
    const off = PROJECT_OFFSETS[i] ?? [(-5 - i), 0, -3];
    return {
      id: `project-${p.slug}`,
      label: p.name,
      sublabel: p.tagline,
      type: "project" as const,
      position: [
        -9 + off[0],
        off[1],
        off[2],
      ] as [number, number, number],
      connects: [],
    };
  });

  const nodes: NodeDef[] = [
    {
      id: "hero",
      label: "Akshit Proothi",
      sublabel: "Staff Software Engineer",
      type: "hero",
      position: [0, 5, 1],
      connects: ["projects-hub", "about", "contact"],
    },
    {
      id: "projects-hub",
      label: "Projects",
      sublabel: `${projects.length} public repos`,
      type: "hub",
      position: [-9, 0.5, -2],
      connects: projects.map((p) => `project-${p.slug}`),
    },
    {
      id: "about",
      label: "About",
      type: "about",
      position: [9, 2, -2],
      connects: [],
    },
    {
      id: "contact",
      label: "Contact",
      type: "contact",
      position: [8, -4, 1],
      connects: [],
    },
    ...projectNodes,
  ];

  const edges: [string, string][] = nodes.flatMap((n) =>
    n.connects.map((c) => [n.id, c] as [string, string])
  );

  return { nodes, edges };
}
