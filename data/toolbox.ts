import type { ToolboxCategory } from "@/types";

export const toolboxCategories: ToolboxCategory[] = [
  {
    category: "Languages",
    items: [
      "Dart",
      "Java",
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Node.js",
      "Kotlin",
      "C++",
      "C",
      "Sass",
    ],
  },
  {
    category: "Frameworks and platforms",
    items: [
      "Flutter",
      "Firebase",
      "React",
      "Next.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "MySQL",
      "Redis",
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
      "NestJS",
    ],
  },
  {
    category: "Developer tools",
    items: [
      "Git",
      "Figma",
      "Docker",
      "npm",
      "GitHub",
      "Postman",
      "VS Code",
      "Android Studio",
      "Linux",
    ],
  },
];

export const toolboxIconSources: string[] = Array.from(
  { length: 36 },
  (_, i) => `/toolbox/${String(i).padStart(2, "0")}.svg`
);
