import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { privacySections } from "@/lib/content/privacy";
import { siteMetadata } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de Privacidade de ${siteMetadata.title}`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h1 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-foreground">
            Política de Privacidade
          </h1>

          <div className="mt-10 space-y-8">
            {privacySections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-sans text-lg font-semibold text-foreground">{section.heading}</h2>
                <div className="mt-2 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
