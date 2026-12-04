import recipesAppImg from "../assets/projects/ra-screen.webp";
import beholdawordImg from "../assets/projects/baw-screen.webp";

export type Project = {
  title: string;
  description: string;
  tools: string[];
  img: string;
  githubUrl: string;
  demoUrl: string;
  testsUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Recipes App",
    description:
      "A single-page application for exploring recipes, filtering them by category, and saving favourites locally.",
    tools: [
      "React",
      "TypeScript",
      "TanStack Query",
      "TanStack Router",
      "Tailwind CSS",
    ],
    img: recipesAppImg,
    githubUrl: "https://github.com/irUdalova/recipes-app",
    demoUrl: "https://recipes-app-demo.netlify.app",
  },
  {
    title: "Behold a Word",
    description:
      "A platform for collecting everyday words you won't find in dictionaries. An MVP built with PHP and MySQL.",
    tools: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "Playwright",
      "pytest",
    ],
    img: beholdawordImg,
    githubUrl: "https://github.com/irUdalova/behold-a-word",
    demoUrl: "http://beholdaword.atwebpages.com",
    testsUrl: "https://github.com/irUdalova/behold-a-word-playwright-tests",
  },
];
