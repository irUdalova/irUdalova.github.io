export type SkillCategory = {
  category: string;
  skills: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "TanStack Query",
      "Redux",
    ],
  },
  {
    category: "Styling",
    skills: ["HTML5", "CSS3", "SCSS", "BEM", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["PHP (Foundational)", "Twig (Basic)", "MySQL"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Docker (Basic)", "Figma", "Photoshop"],
  },
  {
    category: "QA Automation",
    skills: ["Playwright (Basic)", "pytest", "Page Object Model (POM)"],
  },
];
