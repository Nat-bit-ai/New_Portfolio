import type { AboutContent, HeroContent, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Natnael Zerihun",
  firstName: "Natnael",
  lastName: "Zerihun",
  role: "Flutter and full-stack developer",
  location: "Addis Ababa, Ethiopia",
  title: "Natnael Zerihun – Flutter developer",
  description:
    "Computer science student building mobile apps and web backends with Flutter, TypeScript, and PostgreSQL.",
  email: "nathyzer21@gmail.com",
  phone: "+251967323308",
  cvPath: "/cv.pdf",
  cvFileName: "Natnael_Zerihun_CV.pdf",
  navItems: [
    { label: "Work", href: "#work" },
    { label: "Journey", href: "#journey" },
    { label: "Education", href: "#education" },
    { label: "About", href: "#about" },
  ],
};

export const heroContent: HeroContent = {
  badge: "Flutter and full-stack developer · Addis Ababa, Ethiopia",
  firstName: "Natnael",
  lastName: "Zerihun",
  lead: "Computer science student building mobile apps and web backends with Flutter, TypeScript, and PostgreSQL.",
  primaryCta: {
    label: "See my work",
    href: "#work",
  },
  secondaryCta: {
    label: "Get in touch",
    href: "#contact",
  },
  cvCta: {
    label: "Download CV",
    href: "/cv.pdf",
  },
};

export const aboutContent: AboutContent = {
  heading: "I’m a CS student who builds.",
  captionName: "Natnael Zerihun",
  captionDepartment: "Department of Computer Science",
  paragraphs: [
    "I’m Natnael, a third-year computer science student at Addis Ababa University, a passionate full-stack developer and competitive programmer. I love crafting elegant solutions to complex problems and building products that make a difference. When I’m not coding, you’ll find me solving algorithmic challenges.",
    "My approach combines strong fundamentals in algorithmic efficiency with modern web architectures. I enjoy taking complex engineering challenges and turning them into clean, performant software solutions.",
  ],
  marqueeItems: ["Mobile", "Backend", "Frontend", "DevOps"],
};
