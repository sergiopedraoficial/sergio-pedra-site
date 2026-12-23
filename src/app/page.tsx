import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Books } from "@/components/sections/Books";
import { Mentorias } from "@/components/sections/Mentorias";
import { Projects } from "@/components/sections/Projects";
import { CafeComPaoDeQueijo } from "@/components/sections/CafeComPaoDeQueijo";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { siteMetadata } from "@/lib/content/site";
import { heroContent } from "@/lib/content/hero";
import { socialLinks } from "@/lib/content/social";
import { booksContent } from "@/lib/content/books";
import { podcastContent } from "@/lib/content/podcast";

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url,
    images: [siteMetadata.ogImage],
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [siteMetadata.ogImage],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: heroContent.name,
  url: siteMetadata.url,
  image: `${siteMetadata.url}${heroContent.photoSrc}`,
  jobTitle: "Mentor de concursos públicos e escritor",
  description: siteMetadata.description,
  sameAs: socialLinks.map((link) => link.url),
  alumniOf: ["PUC Minas", "UFMG", "Unyleya"],
};

const bookJsonLd = booksContent.items.map((book) => ({
  "@context": "https://schema.org",
  "@type": "Book",
  name: book.title,
  description: book.description,
  ...(book.href && { url: book.href }),
  ...(book.coverSrc && { image: `${siteMetadata.url}${book.coverSrc}` }),
  author: book.authors ?? heroContent.name,
}));

const podcastJsonLd = {
  "@context": "https://schema.org",
  "@type": "PodcastSeries",
  name: podcastContent.name,
  description: podcastContent.description,
  url: `${siteMetadata.url}/#cafe-com-pao-de-queijo`,
  ...(podcastContent.platforms.length > 0 && {
    sameAs: podcastContent.platforms.map((platform) => platform.url),
  }),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {bookJsonLd.map((book) => (
        <script
          key={book.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(book) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastJsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Books />
        <Mentorias />
        <Projects />
        <CafeComPaoDeQueijo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
