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
    certificates: [
      {
        label: "View certificate 1",
        url: "https://coursera.org/share/c1b14a5e82d0220d7a41b08ac1ed630e",
      },
      {
        label: "View certificate 2",
        url: "https://coursera.org/share/258d312288d7380c5b98351d03e0928f",
      },
    ],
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
  {
    id: "mastercard-cybersecurity",
    title: "Cybersecurity Job Simulation",
    badge: "Certificate",
    period: "2026",
    institution: "Mastercard · Forage",
    institutionImage: "/images/institutions/mastercard-forage.svg",
    institutionImageAlt: "Mastercard logo",
    certificateUrl:
      "https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6b2a8d7c60c081e7811487f7_1797953887941_completion_certificate.pdf",
    certificateLabel: "View certificate",
    description:
      "Identified and analyzed security risks, phishing threats, and awareness strategies in Mastercard's Cybersecurity simulation on Forage.",
  },
];
