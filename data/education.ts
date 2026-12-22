import type { EducationItem } from "@/types";

export const educationItems: EducationItem[] = [
  {
    id: "bsc-computer-science",
    title: "BSc Computer Science",
    badge: "Degree",
    period: "Sep. 2024 – Present",
    institution: "Addis Ababa University",
    institutionImage: "/images/institutions/images (1) (1).png",
    institutionImageAlt: "Addis Ababa University official seal",
    description: "Third year, expected graduation 2028.",
  },
  {
    id: "python-certifications",
    title: "Python certifications",
    badge: "Certificate",
    period: "2023 – 2026",
    institution: "Coursera",
    institutionImage: "/images/institutions/coursera.svg",
    institutionImageAlt: "Coursera logo",
    certificateUrl: "https://www.coursera.org/account/accomplishments",
    certificateLabel: "View certificate",
    description:
      "Python programming, now building foundational data structures and algorithms skills.",
  },
  {
    id: "ctc-program",
    title: "5th Batch CTC Program",
    badge: "Training",
    period: "Jul. – Aug. 2026",
    institution: "INSA · Intensive program",
    institutionImage: "/images/institutions/images.png",
    institutionImageAlt: "Information Network Security Administration (INSA) logo",
    certificateUrl: "https://github.com/Nat-bit-ai",
    certificateLabel: "View certificate",
    description:
      "Web foundations, Flutter, backend APIs, databases, security (OWASP), system design, and deployment.",
  },
];
