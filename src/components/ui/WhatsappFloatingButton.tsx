"use client";

import { useEffect, useState } from "react";
import { WhatsappIcon } from "@/components/ui/brand-icons";
import { whatsappConfig } from "@/lib/content/social";
import { useCookieConsentStore } from "@/lib/store/use-cookie-consent-store";

const isDev = process.env.NODE_ENV === "development";

export function WhatsappFloatingButton() {
  // Só renderiza depois de montar no client — evita nascer na posição errada
  // (servidor não sabe o localStorage de ninguém) sem precisar de nenhum
  // truque de timing: nada aparece até a store já estar corrigida (o
  // useLayoutEffect do CookieConsent, que roda antes de qualquer efeito
  // passivo como este, já corrigiu o status por aqui). Mesmo padrão que o
  // próprio aviso de cookies já usa pra não vazar o estado "pending" errado.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const cookieBannerVisible = useCookieConsentStore((state) => state.status === "pending");
  const href = `https://wa.me/${whatsappConfig.phoneNumber}?text=${encodeURIComponent(whatsappConfig.defaultMessage)}`;

  if (!mounted) return null;

  // bottom-4 / bottom-24: mesmo slot do gatilho do ThemePreviewPanel (16px / 96px).
  // bottom-[76px] / bottom-[156px]: esse mesmo slot + 48px do botão do painel + 12px
  // de respiro, empilhado acima dele — só existe em dev, onde o painel também existe.
  const bottomClass = isDev
    ? cookieBannerVisible
      ? "bottom-[156px]"
      : "bottom-[76px]"
    : cookieBannerVisible
      ? "bottom-24"
      : "bottom-4";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed right-4 z-[100] flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 ${bottomClass}`}
    >
      <WhatsappIcon className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
