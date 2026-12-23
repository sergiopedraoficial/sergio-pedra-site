"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Script from "next/script";
import { useCookieConsentStore } from "@/lib/store/use-cookie-consent-store";

const CONSENT_KEY = "cookie-consent";
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// No client, corrige o status antes do primeiro paint (evita o flash de
// posição do WhatsappFloatingButton/ThemePreviewPanel pra quem já escolheu).
// No server (build estático), `window` não existe — cai pra useEffect comum,
// que não faz nada de qualquer forma, só pra não disparar o warning do React
// de useLayoutEffect em ambiente sem DOM.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function CookieConsent() {
  const status = useCookieConsentStore((state) => state.status);
  const setStatus = useCookieConsentStore((state) => state.setStatus);
  const [mounted, setMounted] = useState(false);

  useIsomorphicLayoutEffect(() => {
    setMounted(true);
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") {
      setStatus(stored);
    }
  }, [setStatus]);

  function handleChoice(choice: "accepted" | "rejected") {
    window.localStorage.setItem(CONSENT_KEY, choice);
    setStatus(choice);
  }

  return (
    <>
      {GA_MEASUREMENT_ID && status === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `}
          </Script>
        </>
      )}

      {mounted && status === "pending" && (
        <div className="fixed inset-x-0 bottom-0 z-[90] border-t border-border bg-background p-4 shadow-2xl sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
          <p className="text-sm text-muted">
            Usamos cookies para entender como você usa o site. Você pode aceitar ou recusar a qualquer
            momento. Saiba mais na{" "}
            <a href="/politica-de-privacidade" className="text-accent underline">
              Política de Privacidade
            </a>
            .
          </p>
          <div className="mt-3 flex flex-shrink-0 gap-2 sm:mt-0">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="rounded-full border-2 border-border px-4 py-2 text-sm font-medium text-foreground hover:border-accent"
            >
              Recusar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
