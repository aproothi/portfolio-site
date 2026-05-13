export type NodeType = "hero" | "hub" | "project" | "about" | "contact";

export interface NodeDef {
  id: string;
  label: string;
  sublabel?: string;
  type: NodeType;
  position: [number, number, number];
  connects: string[];
}
