import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import { Outfit } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { siteMetadata } from "@/lib/content/site";
import { heroContent } from "@/lib/content/hero";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { WhatsappFloatingButton } from "@/components/ui/WhatsappFloatingButton";
import "./globals.css";

const ThemePreviewPanel =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("@/components/dev/ThemePreviewPanel").then((mod) => mod.ThemePreviewPanel))
    : null;

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: siteMetadata.title,
    template: `%s | ${heroContent.name}`,
  },
  authors: [{ name: heroContent.name, url: siteMetadata.url }],
  alternates: {
    canonical: siteMetadata.url,
  },
};

// Valores fixos porque metadata é gerada no servidor, sem acesso às CSS vars do
// tema — precisam ser mantidos em sincronia manualmente com --color-background
// em src/app/globals.css (light: #ffffff, dark: #0b1120).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={outfit.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <noscript>
          <style>{".reveal-hidden{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <ToastContainer position="top-right" />
          <CookieConsent />
          <WhatsappFloatingButton />
          {ThemePreviewPanel && <ThemePreviewPanel />}
        </ThemeProvider>
      </body>
    </html>
  );
}
