import Image from "next/image";
import { heroContent } from "@/lib/content/hero";
import { navLinks } from "@/lib/content/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center gap-6 border-b border-border pb-8 md:flex-row md:justify-between">
          <a href="#" aria-label={heroContent.name}>
            <Image
              src={heroContent.logoSrc}
              alt={heroContent.logoAlt}
              title={heroContent.logoAlt}
              width={32}
              height={32}
              className="h-8 w-8"
            />
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-foreground hover:text-accent">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex justify-center">
          <p className="text-sm text-muted">
            &copy; {year} {heroContent.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
