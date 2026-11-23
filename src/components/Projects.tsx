import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-border border-t py-20 md:py-28"
    >
      <div className="content">
        <div className="mb-14 max-w-2xl">
          <h2
            id="projects-heading"
            className="text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Projects
          </h2>
          <p className="text-muted-foreground mt-3 leading-relaxed text-pretty">
            A selection of things I&apos;ve built while learning and practicing
            frontend development.
          </p>
        </div>

        <div className="flex flex-col gap-20 md:gap-28">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
