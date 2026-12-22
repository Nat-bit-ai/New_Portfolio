export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  location: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  cvPath: string;
  cvFileName: string;
  navItems: NavItem[];
}

export interface HeroContent {
  badge: string;
  firstName: string;
  lastName: string;
  lead: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  cvCta: {
    label: string;
    href: string;
  };
}

export interface AboutContent {
  heading: string;
  captionName: string;
  captionDepartment: string;
  paragraphs: string[];
  marqueeItems: string[];
}

export interface ProjectGradient {
  c1: string;
  c2: string;
  c3: string;
  accent: string;
}

export interface Project {
  id: string;
  title: string;
  date: string;
  role?: string;
  meta: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  extraLinks?: { label: string; url: string }[];
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  gradient: ProjectGradient;
}

export interface JourneyItem {
  id: string;
  year: string;
  period: string;
  title: string;
  description: string;
}

export type EducationBadge = "Degree" | "Certificate" | "Training";

export interface EducationItem {
  id: string;
  title: string;
  badge: EducationBadge;
  period: string;
  institution: string;
  institutionImage?: string;
  institutionImageAlt?: string;
  certificateUrl?: string;
  certificateLabel?: string;
  certificates?: { label: string; url: string }[];
  description: string;
}

export interface ToolboxCategory {
  category: "Languages" | "Frameworks and platforms" | "Developer tools";
  items: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  ariaLabel: string;
  color: string;
  hoverInk?: string;
  fillGradient?: string;
  isExternal?: boolean;
}

export interface ContactContent {
  headingLines: [string, string];
  note: string;
  email: string;
  phone: string;
  cvHref: string;
}
