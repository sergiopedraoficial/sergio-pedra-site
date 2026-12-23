"use client";

import { aboutContent } from "@/lib/content/about";
import { useFadeInOnScroll } from "@/lib/animations/use-fade-in-on-scroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="sobre" className="bg-card">
      <div ref={ref} className="reveal-hidden mx-auto max-w-3xl px-6 py-14 md:py-20">
        <SectionHeading title={aboutContent.heading} />

        <div className="mt-4 space-y-4">
          {aboutContent.bioParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-base text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
