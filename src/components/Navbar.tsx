import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-6 flex h-12 items-center justify-between">
        <a href="/" className="px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
          aproothi
        </a>
        <nav className="flex items-center gap-0.5">
          {["Projects", "About", "Contact"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {label}
            </a>
          ))}
          <div className="ml-2 pl-2 border-l border-border">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
