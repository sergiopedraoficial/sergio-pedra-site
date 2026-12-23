import type { SocialLink, WhatsappConfig } from "@/types/content";

export const socialLinks: SocialLink[] = [
  {
    platform: "instagram",
    url: "https://www.instagram.com/sergiopedraoficial",
    icon: "instagram",
    label: "Instagram de Sérgio Pedra",
  },
  {
    platform: "facebook",
    url: "https://www.facebook.com/sergiopedraoficial",
    icon: "facebook",
    label: "Facebook de Sérgio Pedra",
  },
  {
    platform: "youtube",
    url: "https://www.youtube.com/channel/UCVNoHrnG9hSI9MhxavalURw",
    icon: "youtube",
    label: "Canal do YouTube de Sérgio Pedra",
  },
];

export const whatsappConfig: WhatsappConfig = {
  phoneNumber: "5500000000000",
  defaultMessage: "Olá! Vim pelo site e gostaria de saber mais sobre a mentoria.",
};
