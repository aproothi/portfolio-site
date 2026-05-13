import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative dot-grid border-b border-border overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          Akshit Proothi
        </h1>
        <p className="text-base text-muted-foreground max-w-xl leading-relaxed mb-10 border-l-2 border-border pl-4">
          Staff Software Engineer · 15+ years building backend systems,
          developer tools, and data platforms. I occasionally take on freelance
          and consulting work. Feel free to reach out.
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
    </section>
  );
}
