"use client";

import { useEffect, useRef, useState } from "react";
import { Poppins, Manrope, Sora, Inter } from "next/font/google";
import { Palette as PaletteIcon, X } from "lucide-react";
import { useCookieConsentStore } from "@/lib/store/use-cookie-consent-store";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-poppins" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const FONT_OPTIONS = [
  { id: "outfit", label: "Outfit (atual)", family: "var(--font-outfit), sans-serif" },
  { id: "poppins", label: "Poppins", family: "var(--font-poppins), sans-serif" },
  { id: "manrope", label: "Manrope", family: "var(--font-manrope), sans-serif" },
  { id: "sora", label: "Sora", family: "var(--font-sora), sans-serif" },
  { id: "inter", label: "Inter", family: "var(--font-inter), sans-serif" },
  { id: "serotiva-aprox", label: "Serotiva (aprox.)", family: "var(--font-sora), sans-serif" },
];

// Cores fixas de propósito: são a definição de cada paleta candidata, não devem
// refletir o tema ativo (o objetivo é comparar as opções lado a lado).
const PALETTE_OPTIONS = [
  { id: "amber", label: "Âmbar (atual)", swatch: "#b45309" },
  { id: "blue", label: "Azul profissional", swatch: "#2563eb" },
  { id: "emerald", label: "Verde esmeralda", swatch: "#059669" },
  { id: "violet", label: "Roxo moderno", swatch: "#7c3aed" },
  { id: "cafe", label: "Café com Pão de Queijo", swatch: "#cc7317" },
];

export function ThemePreviewPanel() {
  const [open, setOpen] = useState(false);
  const [font, setFont] = useState("outfit");
  const [palette, setPalette] = useState("amber");
  const containerRef = useRef<HTMLDivElement>(null);
  const cookieBannerVisible = useCookieConsentStore((state) => state.status === "pending");
  // Ver WhatsappFloatingButton.tsx: só renderiza depois de montar, mesmo
  // padrão do aviso de cookies — evita nascer na posição errada sem precisar
  // de nenhum truque de timing.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.add(poppins.variable, manrope.variable, sora.variable, inter.variable);
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    if (font === "outfit") {
      document.documentElement.removeAttribute("data-font-preview");
    } else {
      document.documentElement.setAttribute("data-font-preview", font);
    }
  }, [font]);

  useEffect(() => {
    if (palette === "amber") {
      document.documentElement.removeAttribute("data-palette");
    } else {
      document.documentElement.setAttribute("data-palette", palette);
    }
  }, [palette]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className={`fixed right-4 z-[100] flex flex-col items-end font-sans transition-[bottom] duration-300 ${
        cookieBannerVisible ? "bottom-24" : "bottom-4"
      }`}
    >
      {open && (
        <div className="mb-3 w-72 rounded-2xl border border-border bg-background p-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Preview (somente dev)</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="text-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">Fonte</p>
            <div className="mt-2 space-y-1">
              {FONT_OPTIONS.map((option) => (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => setFont(option.id)}
                  style={{ fontFamily: option.family }}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    font === option.id
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground hover:bg-card"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">Paleta de cor</p>
            <div className="mt-2 flex gap-2">
              {PALETTE_OPTIONS.map((option) => (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => setPalette(option.id)}
                  aria-label={option.label}
                  title={option.label}
                  style={{ backgroundColor: option.swatch }}
                  className={`h-8 w-8 rounded-full transition-transform ${
                    palette === option.id
                      ? "scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-background"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Abrir preview de tema"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
      >
        <PaletteIcon className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
