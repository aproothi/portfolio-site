import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { projects, type ProjectStatus } from "@/data/projects";

const statusLabel: Record<ProjectStatus, string> = {
  npm: "NPM",
  pypi: "PyPI",
  live: "Live",
  wip: "In Progress",
};

export function Projects() {
  return (
    <section id="projects" className="border-b border-border">
      <div className="mx-auto max-w-5xl">
        <div className="px-6 py-3 border-b border-border flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Projects
          </span>
          <span className="text-xs text-muted-foreground/50 font-mono">
            / {projects.length} public repos
          </span>
        </div>
        <div className="divide-y divide-border">
          {projects.map((project) => (
            <div
              key={project.slug}
              className="px-6 py-5 hover:bg-muted/30 transition-colors group"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-3 min-w-0">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-mono text-sm font-semibold hover:underline underline-offset-4 truncate"
                  >
                    {project.name}
                  </Link>
                  <div className="flex gap-1.5 flex-shrink-0">
                    {project.status.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] uppercase tracking-widest border border-border px-1.5 py-0.5 text-muted-foreground"
                      >
                        {statusLabel[s]}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <GitHubIcon size={13} />
                    Source
                  </a>
                  {project.npmUrl && (
                    <a
                      href={project.npmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink size={13} />
                      NPM
                    </a>
                  )}
                  {project.pypiUrl && (
                    <a
                      href={project.pypiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink size={13} />
                      PyPI
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink size={13} />
                      Demo
                    </a>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {project.tagline}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="text-[11px] font-mono font-normal px-1.5 py-0"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
