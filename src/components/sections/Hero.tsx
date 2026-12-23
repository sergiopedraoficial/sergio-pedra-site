"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { heroContent } from "@/lib/content/hero";
import { Button } from "@/components/ui/Button";

export function Hero() {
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
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-14 md:flex-row md:py-28">
        <div ref={containerRef} className="flex-1 text-center md:text-left">
          <h1 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground">
            {heroContent.tagline}
          </h1>
          <p className="mt-4 text-lg text-muted">{heroContent.subheadline}</p>
          <div className="mt-8">
            <Button href={heroContent.ctaHref}>{heroContent.ctaLabel}</Button>
          </div>
        </div>

        <div className="relative isolate flex-1">
          <div
            className="absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-accent)_0%,transparent_70%)] opacity-30"
            aria-hidden="true"
          />
          <Image
            src={heroContent.photoSrc}
            alt={heroContent.photoAlt}
            title={heroContent.photoAlt}
            width={480}
            height={480}
            priority
            fetchPriority="high"
            className="portrait-fade relative mx-auto h-auto w-full max-w-sm"
          />
        </div>
      </div>
    </section>
  );
}
