const techStack = [
  ["Java / JVM", "Node.js / TypeScript"],
  ["Python", "Go"],
  ["PostgreSQL", "Redis"],
  ["ClickHouse", "AWS / Terraform"],
  ["Next.js", "Docker / ECS"],
];

export function AboutContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
        <p>
          Staff Software Engineer with 15+ years building high-throughput backend systems,
          distributed infrastructure, and developer tooling. Primary background in Java and the
          JVM ecosystem, with deep secondary experience in Node.js/TypeScript, Python, and Go.
        </p>
        <p>
          Drawn to the intersection of platform engineering and developer experience, building
          the systems other engineers rely on. I occasionally take on freelance and consulting
          projects in dev tools, SaaS/B2B, and data infrastructure.
        </p>
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-3">
          Technologies
        </p>
        <div className="space-y-1.5">
          {techStack.map(([a, b]) => (
            <div key={a} className="grid grid-cols-2 gap-1.5">
              <span className="text-xs text-muted-foreground border border-border px-2 py-1 font-mono">
                {a}
              </span>
              <span className="text-xs text-muted-foreground border border-border px-2 py-1 font-mono">
                {b}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
