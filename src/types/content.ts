export interface SiteMetadata {
  title: string;
  description: string;
  ogImage: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroContent {
  name: string;
  tagline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  photoSrc: string;
  photoAlt: string;
  logoSrc: string;
  logoAlt: string;
}

export interface BookItem {
  title: string;
  description: string;
  coverSrc?: string;
  href?: string;
  authors?: string[];
}

export interface AboutContent {
  heading: string;
  bioParagraphs: string[];
}

export interface BooksContent {
  heading: string;
  subtitle?: string;
  items: BookItem[];
}

export interface MentoriaItem {
  title: string;
  description: string;
  icon: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  href?: string;
}

export interface PodcastPlatform {
  name: string;
  url: string;
  icon: string;
}

export interface PodcastEpisode {
  title: string;
  url: string;
  coverSrc?: string;
}

export interface PodcastContent {
  name: string;
  tagline: string;
  description: string;
  platforms: PodcastPlatform[];
  episodes: PodcastEpisode[];
  logoSrcLight: string;
  logoSrcDark: string;
  logoAlt: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface WhatsappConfig {
  phoneNumber: string;
  defaultMessage: string;
}

export interface ContactContent {
  successHeading: string;
  successMessage: string;
  socialCta: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  consent: boolean;
}

export interface UIState {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}
