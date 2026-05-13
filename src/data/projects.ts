export type ProjectStatus = "npm" | "pypi" | "live" | "wip";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  tier: string;
  status: ProjectStatus[];
  githubUrl: string;
  demoUrl?: string;
  npmUrl?: string;
  pypiUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "sliding-rate-limiter-redis",
    name: "sliding-rate-limiter-redis",
    tagline: "Redis-backed sliding window rate limiter",
    description:
      "Production-ready sliding window rate limiter built on Redis. Ships as both an NPM package (TypeScript/Node.js) and a PyPI package (Python). Uses Redis sorted sets for O(log n) per-window tracking with atomic Lua scripts to eliminate race conditions under concurrent load.",
    tags: ["TypeScript", "Python", "Redis", "NPM", "PyPI"],
    tier: "L2",
    status: ["npm", "pypi"],
    githubUrl: "https://github.com/aproothi/sliding-rate-limiter-redis",
    npmUrl: "https://www.npmjs.com/package/@aproothi/sliding-rate-limiter-redis",
    pypiUrl: "https://pypi.org/project/sliding-rate-limiter-redis",
  },
  {
    slug: "easysh",
    name: "easysh",
    tagline: "Natural language to shell commands",
    description:
      "LLM-powered terminal assistant that translates plain English into shell commands. Type what you want to do; get the right command back. Runs as a global CLI tool, works with your existing shell, and explains commands before running them. Published to NPM.",
    tags: ["TypeScript", "Node.js", "LLM", "CLI"],
    tier: "L1",
    status: ["npm"],
    githubUrl: "https://github.com/aproothi/easysh",
    npmUrl: "https://www.npmjs.com/package/easysh",
  },
];
