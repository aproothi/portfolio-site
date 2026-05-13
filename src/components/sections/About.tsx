const techStack = [
  ["Java / JVM", "Node.js / TypeScript"],
  ["Python", "Go"],
  ["PostgreSQL", "Redis"],
  ["ClickHouse", "AWS / Terraform"],
  ["Next.js", "Docker / ECS"],
];

export function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-5xl">
        <div className="px-6 py-3 border-b border-border">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            About
          </span>
        </div>
        <div className="grid md:grid-cols-[1fr_280px] divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="px-6 py-8 space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              Staff Software Engineer with 15+ years building high-throughput
              backend systems, distributed infrastructure, and developer
              tooling. Primary background in Java and the JVM ecosystem, with
              deep secondary experience in Node.js/TypeScript, Python, and Go.
            </p>
            <p>
              Drawn to the intersection of platform engineering and developer
              experience, building the systems other engineers rely on. I
              occasionally take on freelance and consulting projects in dev
              tools, SaaS/B2B, and data infrastructure.
            </p>
          </div>
          <div className="px-6 py-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-4">
              Technologies
            </p>
            <div className="space-y-2">
              {techStack.map(([a, b]) => (
                <div key={a} className="grid grid-cols-2 gap-2">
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
      </div>
    </section>
  );
}
