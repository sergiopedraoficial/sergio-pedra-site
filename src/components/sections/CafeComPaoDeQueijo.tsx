"use client";

import Image from "next/image";
import { podcastContent } from "@/lib/content/podcast";
import { useFadeInOnScroll } from "@/lib/animations/use-fade-in-on-scroll";

export function CafeComPaoDeQueijo() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="cafe-com-pao-de-queijo" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div
          ref={ref}
          data-palette="cafe"
          className="reveal-hidden flex flex-col items-center gap-10 rounded-3xl border-2 border-accent bg-card px-6 py-16 text-center text-foreground sm:px-16 md:flex-row md:text-left"
        >
          <div className="relative h-40 w-40 flex-shrink-0 sm:h-56 sm:w-56">
            <Image
              src={podcastContent.logoSrcLight}
              alt={podcastContent.logoAlt}
              title={podcastContent.logoAlt}
              fill
              sizes="224px"
              className="object-contain dark:hidden"
            />
            <Image
              src={podcastContent.logoSrcDark}
              alt={podcastContent.logoAlt}
              title={podcastContent.logoAlt}
              fill
              sizes="224px"
              className="hidden object-contain dark:block"
            />
          </div>

          <div className="flex-1">
            <h2 className="font-sans text-2xl font-semibold">{podcastContent.name}</h2>
            <p className="mt-2 text-lg text-muted">{podcastContent.tagline}</p>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted md:mx-0">{podcastContent.description}</p>

            {podcastContent.platforms.length > 0 ? (
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                {podcastContent.platforms.map((platform) => (
                  <li key={platform.name}>
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
                    >
                      {platform.name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8 inline-block rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
                Em breve disponível nas principais plataformas de áudio.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
