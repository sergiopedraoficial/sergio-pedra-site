"use client";

import { projectItems } from "@/lib/content/projects";
import { useFadeInOnScroll } from "@/lib/animations/use-fade-in-on-scroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="projetos" className="bg-card">
      <div ref={ref} className="reveal-hidden mx-auto max-w-6xl px-6 py-14 md:py-20">
        <SectionHeading title="Outros projetos" subtitle="Além da mentoria, Sérgio Pedra também está envolvido em outras iniciativas." />

        <ul className="mt-10 space-y-6">
          {projectItems.map((project) => (
            <li key={project.title} className="rounded-lg border border-border bg-background p-6">
              <h3 className="font-sans font-semibold text-foreground">{project.title}</h3>
              <p className="mt-2 text-sm text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
