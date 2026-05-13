import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export function FallbackLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-border px-6 py-4">
        <p className="text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40">
          Akshit Proothi · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
