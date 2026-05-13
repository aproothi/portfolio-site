import { Mail } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";

const links = [
  {
    href: "mailto:aproothi@gmail.com",
    label: "aproothi@gmail.com",
    sublabel: "Email",
    icon: <Mail size={15} />,
    external: false,
  },
  {
    href: "https://github.com/aproothi",
    label: "github.com/aproothi",
    sublabel: "GitHub",
    icon: <GitHubIcon size={15} />,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="border-b border-border">
      <div className="mx-auto max-w-5xl">
        <div className="px-6 py-3 border-b border-border">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Contact
          </span>
        </div>
        <div className="px-6 py-8">
          <p className="text-sm text-muted-foreground mb-6 max-w-md">
            I occasionally take on freelance and consulting work. Best way to
            reach me is email.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            {links.map(({ href, label, sublabel, icon, external }) => (
              <a
                key={href}
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex items-center gap-3 border border-border px-4 py-3 hover:border-foreground/30 hover:bg-muted/30 transition-colors group"
              >
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {icon}
                </span>
                <div>
                  <p className="text-xs font-mono font-medium">{label}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">
                    {sublabel}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
