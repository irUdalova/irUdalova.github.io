import placeholderImg from "../assets/projects/placeholder.svg";

export type Project = {
  title: string;
  description: string;
  tools: string[];
  img: string;
  githubUrl: string;
  demoUrl: string;
};

export const projects: Project[] = [
  {
    title: "TaskFlow",
    description:
      "A task management application that helps users organize daily activities, track progress, and manage priorities.",
    tools: ["React", "TypeScript", "Tailwind CSS"],
    img: placeholderImg,
    githubUrl: "https://github.com/example/taskflow",
    demoUrl: "https://example.com/taskflow",
  },
  {
    title: "WeatherNow",
    description:
      "A responsive weather application displaying current weather conditions and forecasts for different locations.",
    tools: ["React", "JavaScript", "CSS3", "REST API"],
    img: placeholderImg,
    githubUrl: "https://github.com/example/weathernow",
    demoUrl: "https://example.com/weathernow",
  },
  {
    title: "BookShelf",
    description:
      "A book collection application where users can browse books, save their favorites, and manage their reading lists.",
    tools: ["React", "TypeScript", "Redux", "SCSS"],
    img: placeholderImg,
    githubUrl: "https://github.com/example/bookshelf",
    demoUrl: "https://example.com/bookshelf",
  },
];
