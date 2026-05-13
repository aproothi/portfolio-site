import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { projects, type ProjectStatus } from "@/data/projects";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  npm: "NPM",
  pypi: "PyPI",
  live: "Live",
  wip: "WIP",
};

const STATUS_URLS = (p: (typeof projects)[0]) => ({
  npm: p.npmUrl,
  pypi: p.pypiUrl,
  live: p.demoUrl,
  wip: undefined,
});

interface Props {
  slug: string;
}

export function ProjectContent({ slug }: Props) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;

  const statusUrls = STATUS_URLS(project);

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <h2 className="font-mono text-lg font-semibold">{project.name}</h2>
          <div className="flex gap-1">
            {project.status.map((s) => (
              <span
                key={s}
                className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border border-purple-500/30 text-purple-400/70"
              >
                {STATUS_LABELS[s]}
              </span>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground font-mono">{project.tagline}</p>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>

      <div className="flex flex-wrap gap-1">
        {project.tags.map((tag) => (
          <span key={tag} className="font-mono text-[9px] text-muted-foreground/60 border border-border px-1.5 py-0.5">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-3 pt-1">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors border border-border px-3 py-2 hover:border-foreground/30"
        >
          <GitHubIcon size={13} />
          View source
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors border border-border px-3 py-2 hover:border-foreground/30"
          >
            <ExternalLink size={13} />
            Live demo
          </a>
        )}
        {project.status.map((s) => {
          const url = statusUrls[s];
          if (!url || s === "live") return null;
          return (
            <a
              key={s}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-purple-400/70 hover:text-purple-300 transition-colors border border-purple-500/20 px-3 py-2 hover:border-purple-500/40"
            >
              <ExternalLink size={13} />
              {STATUS_LABELS[s]}
            </a>
          );
        })}
      </div>
    </div>
  );
}
