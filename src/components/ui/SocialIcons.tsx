import type { SVGProps } from "react";
import type { SocialLink } from "@/types/content";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/ui/brand-icons";

const iconByPlatform: Record<string, (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
};

interface SocialIconsProps {
  links: SocialLink[];
}

export function SocialIcons({ links }: SocialIconsProps) {
  return (
    <ul className="flex items-center gap-4">
      {links.map((link) => {
        const Icon = iconByPlatform[link.icon];
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-muted hover:text-accent"
            >
              {Icon && <Icon className="h-5 w-5" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
