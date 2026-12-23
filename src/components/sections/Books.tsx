"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { booksContent } from "@/lib/content/books";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

function formatAuthors(authors: string[]): string {
  if (authors.length < 2) return authors.join("");
  return `${authors.slice(0, -1).join(", ")} e ${authors[authors.length - 1]}`;
}

export function Books() {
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
    <section id="livros" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <SectionHeading title={booksContent.heading} subtitle={booksContent.subtitle} />

        <div ref={containerRef} className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {booksContent.items.map((book) => {
            const content = (
              <>
                {book.coverSrc && (
                  <div className="relative mx-auto h-60 w-40 flex-shrink-0 overflow-hidden rounded-lg shadow-md">
                    <Image
                      src={book.coverSrc}
                      alt={`Capa do livro ${book.title}`}
                      title={`Capa do livro ${book.title}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <p className="font-sans font-medium text-foreground">{book.title}</p>
                    {book.href && (
                      <ExternalLink className="h-4 w-4 flex-shrink-0 text-muted" aria-hidden="true" />
                    )}
                  </div>
                  {book.authors && (
                    <p className="mt-1 text-xs text-muted">{formatAuthors(book.authors)}</p>
                  )}
                  <p className="mt-2 text-sm text-muted">{book.description}</p>
                  {book.href && <p className="mt-3 text-sm font-medium text-accent">Ver na loja</p>}
                </div>
              </>
            );

            const cardClassName =
              "flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-transform will-change-transform";

            return (
              <div key={book.title}>
                {book.href ? (
                  <a
                    href={book.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClassName} hover:-translate-y-0.5 hover:border-accent hover:shadow-lg`}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={cardClassName}>{content}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
