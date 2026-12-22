import type { ContactContent, SocialLink } from "@/types";

export const contactContent: ContactContent = {
  headingLines: ["Let’s build", "something."],
  note: "Open for internships, projects, and collaborations.",
  email: "nathyzer21@gmail.com",
  phone: "+251967323308",
  cvHref: "/Natnael_Zerhiun_CV.pdf",
};

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/natnael-zerihun-695b50457/",
    ariaLabel: "LinkedIn",
    color: "#0A66C2",
    isExternal: true,
  },
  {
    name: "GitHub",
    href: "https://github.com/Nat-bit-ai",
    ariaLabel: "GitHub",
    color: "#f0f6fc",
    hoverInk: "#0d1117",
    isExternal: true,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/natty_1518_/",
    ariaLabel: "Instagram",
    color: "#dc2743",
    fillGradient:
      "linear-gradient(45deg,#f09433,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888)",
    isExternal: true,
  },
  {
    name: "Telegram",
    href: "https://t.me/nathy2127",
    ariaLabel: "Telegram",
    color: "#26A5E4",
    isExternal: true,
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/freelancers/~0124e28ec3e10863fc",
    ariaLabel: "Upwork",
    color: "#14A800",
    isExternal: true,
  },
  {
    name: "Call",
    href: "tel:+251967323308",
    ariaLabel: "Call",
    color: "#34C759",
    isExternal: false,
  },
];
