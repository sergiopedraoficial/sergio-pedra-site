import { MessageCircle } from "lucide-react";
import type { WhatsappConfig } from "@/types/content";
import { Button } from "@/components/ui/Button";

interface WhatsappButtonProps {
  config: WhatsappConfig;
}

export function WhatsappButton({ config }: WhatsappButtonProps) {
  const href = `https://wa.me/${config.phoneNumber}?text=${encodeURIComponent(config.defaultMessage)}`;

  return (
    <Button href={href} target="_blank" rel="noopener noreferrer" className="gap-2">
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      Falar no WhatsApp
    </Button>
  );
}
