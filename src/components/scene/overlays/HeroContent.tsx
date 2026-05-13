import { Mail } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Akshit Proothi</h1>
        <p className="font-mono text-xs uppercase tracking-widest text-purple-400/70">
          Staff Software Engineer
        </p>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-border pl-4 max-w-lg">
        15+ years building high-throughput backend systems, distributed infrastructure, and developer
        tooling. I occasionally take on freelance and consulting work. Feel free to reach out.
      </p>
      <div className="flex gap-3">
        <a
          href="https://github.com/aproothi"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "default", size: "sm" }), "font-mono text-xs tracking-wide gap-2")}
        >
          <GitHubIcon size={14} />
          GitHub
        </a>
        <a
          href="mailto:aproothi@gmail.com"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "font-mono text-xs tracking-wide gap-2")}
        >
          <Mail size={14} />
          Get in touch
        </a>
      </div>
    </div>
  );
}
