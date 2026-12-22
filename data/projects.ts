import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "e-invoice-service",
    title: "E-Invoice Service",
    date: "Sep. 2026",
    role: "Team project, 2 members",
    meta: "Sep. 2026 · Team project, 2 members",
    description:
      "Owned the Access & Platform track of an e-invoicing service for Sirara: API-key authentication and key management.",
    tags: ["TypeScript", "Express", "Prisma", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/Sirara-Technologies/e-Invoice-Service",
    liveUrl: "https://e-invoice-service.onrender.com/",
    extraLinks: [
      {
        label: "Sirara",
        url: "https://sirara-tp1e.onrender.com/",
      },
    ],
    image: "/images/projects/Screenshot From 2026-12-22 15-28-10.png",
    imageAlt: "Sirara Enterprise ERP landing page",
    gradient: {
      c1: "#46c8ff",
      c2: "#3b5bff",
      c3: "#8a5cff",
      accent: "#46c8ff",
    },
  },
  {
    id: "school-guardian-system",
    title: "School Guardian System",
    date: "Aug. 2026",
    role: "Collaborative project",
    meta: "Aug. 2026 · Collaborative project",
    description:
      "Flutter mobile app with role-based access, attendance, gradebook, homework, and a Gemini study assistant.",
    tags: ["Flutter", "Riverpod", "JWT"],
    githubUrl:
      "https://github.com/SchoolGuardian-Platform/Flutter_New_Demo_App",
    liveUrl: "https://github.com/SchoolGuardian-Platform/Flutter_New_Demo_App", // TODO: replace with hosted URL
    image: "/images/projects/school-guardian-phone.png",
    imageAlt: "School Guardian System mobile Academic Hub screen",
    imageFit: "contain",
    gradient: {
      c1: "#ff8a6b",
      c2: "#ff4f8b",
      c3: "#b24bff",
      accent: "#ff8a6b",
    },
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    date: "Jun. 2026",
    role: "Collaborative project",
    meta: "Jun. 2026 · Collaborative project",
    description:
      "Contributed to UI design, database design, and the auth controller functions.",
    tags: ["UI design", "Database design", "Auth"],
    githubUrl: "https://github.com/Nat-bit-ai", // TODO: replace with repo URL
    liveUrl: "https://github.com/Nat-bit-ai", // TODO: replace with hosted URL
    image: "/images/projects/Screenshot 2026-07-29 020836.png",
    imageAlt: "Wardline Hospital Management System patient portal",
    gradient: {
      c1: "#7be0b0",
      c2: "#1fa3a3",
      c3: "#1a6fd0",
      accent: "#5fe3b0",
    },
  },
  {
    id: "national-voting-system",
    title: "National Voting System",
    date: "Apr. 2026",
    meta: "Apr. 2026",
    description:
      "Desktop app for Ethiopia’s digital voting with Fayda QR verification, BCrypt, role-based admin, and one-person-one-vote checks.",
    tags: ["Java Swing", "PostgreSQL", "BCrypt"],
    githubUrl: "https://github.com/Nat-bit-ai/National-Voting-System-Project",
    liveUrl: "https://github.com/Nat-bit-ai/National-Voting-System-Project", // TODO: replace with hosted URL
    image: "/images/projects/Screenshot 2026-07-29 021550.png",
    imageAlt: "National Digital Voting System desktop login interface",
    gradient: {
      c1: "#ffd36b",
      c2: "#ff9a3d",
      c3: "#ff5e5e",
      accent: "#ffc247",
    },
  },
  {
    id: "e-commerce-app",
    title: "E-Commerce App",
    date: "Jul. 2026",
    meta: "Jul. 2026",
    description:
      "Cross-platform e-commerce mobile application built with Flutter and Dart, with Firebase integration.",
    tags: ["Flutter", "Dart", "Firebase"],
    githubUrl: "https://github.com/Nat-bit-ai/Flutter_New_Demo_App",
    liveUrl: "https://github.com/Nat-bit-ai/Flutter_New_Demo_App", // TODO: replace with hosted URL
    gradient: {
      c1: "#c79bff",
      c2: "#6f5bff",
      c3: "#2fb8ff",
      accent: "#b48cff",
    },
  },
];
