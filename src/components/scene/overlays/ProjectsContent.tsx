import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/data/projects";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  npm: "NPM",
  pypi: "PyPI",
  live: "Live",
  wip: "WIP",
};

export function ProjectsContent() {
  return (
    <div className="space-y-1">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-4">
        {projects.length} public repos
      </p>
      <div className="divide-y divide-border">
        {projects.map((p) => (
          <div key={p.slug} className="py-4 group">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-mono text-sm font-medium">{p.name}</span>
                  <div className="flex gap-1">
                    {p.status.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border border-purple-500/30 text-purple-400/70"
                      >
                        {STATUS_LABELS[s]}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{p.tagline}</p>
                <div className="flex flex-wrap gap-1">
                  {p.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[9px] text-muted-foreground/60 border border-border px-1.5 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <GitHubIcon size={14} />
                </a>
                {p.demoUrl && (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
