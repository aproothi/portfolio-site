import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.name} · Akshit Proothi`,
    description: project.tagline,
  };
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft size={14} />
        All projects
      </Link>

      <div className="mb-6">
        <h1 className="font-mono text-3xl font-bold tracking-tight mb-2">
          {project.name}
        </h1>
        <p className="text-lg text-muted-foreground">{project.tagline}</p>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-8">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="font-normal">
            {tag}
          </Badge>
        ))}
      </div>

      <p className="text-muted-foreground leading-relaxed mb-10 max-w-2xl">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm border border-border rounded-md px-4 py-2 hover:border-foreground/30 hover:text-foreground text-muted-foreground transition-colors"
        >
          <GitHubIcon size={15} />
          View on GitHub
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm border border-border rounded-md px-4 py-2 hover:border-foreground/30 hover:text-foreground text-muted-foreground transition-colors"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
        {project.npmUrl && (
          <a
            href={project.npmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm border border-border rounded-md px-4 py-2 hover:border-foreground/30 hover:text-foreground text-muted-foreground transition-colors"
          >
            <ExternalLink size={15} />
            View on NPM
          </a>
        )}
        {project.pypiUrl && (
          <a
            href={project.pypiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm border border-border rounded-md px-4 py-2 hover:border-foreground/30 hover:text-foreground text-muted-foreground transition-colors"
          >
            <ExternalLink size={15} />
            View on PyPI
          </a>
        )}
      </div>
    </main>
  );
}
