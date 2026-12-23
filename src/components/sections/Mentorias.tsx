"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { mentoriaItems } from "@/lib/content/mentorias";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function Mentorias() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(container.children, {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: container, start: "top 90%" },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="mentorias" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <SectionHeading
          title="Mentoria"
          subtitle="Um acompanhamento estruturado para quem quer conquistar a aprovação em concurso público."
        />

        <div ref={containerRef} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mentoriaItems.map((item) => {
            const Icon = Icons[item.icon as keyof typeof Icons] as LucideIcon;
            return (
              <div key={item.title} className="rounded-lg border border-border bg-card p-6">
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-sans font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
