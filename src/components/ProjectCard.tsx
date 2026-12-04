import type { Project } from "../data/projects";
import { ExternalLinkIcon, GitHubIcon, TestsIcon } from "../lib/icons";
import { ButtonLink } from "./ButtonLink";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, tools, img, githubUrl, demoUrl, testsUrl } =
    project;

  return (
    <article className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
      {/* Text: below the screenshot on mobile, left column on desktop */}
      <div className="order-2 md:order-1">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-muted-foreground mt-3 leading-relaxed text-pretty">
          {description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {tools.map((tool) => (
            <li
              key={tool}
              className="border-border bg-secondary rounded-full border px-3 py-1 text-xs font-medium"
            >
              {tool}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={demoUrl} target="_blank" rel="noreferrer">
            <ExternalLinkIcon className="size-4" />
            Live Demo
          </ButtonLink>
          <ButtonLink
            variant="secondary"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </ButtonLink>
          {/* Optional: only projects with a test suite have testsUrl */}
          {testsUrl && (
            <ButtonLink
              variant="soft"
              href={testsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <TestsIcon className="size-4" />
              Tests
            </ButtonLink>
          )}
        </div>
      </div>

      {/*
        Screenshot: above the text on mobile, right column on desktop.
        A mouse/touch shortcut to the demo. Hidden from the keyboard and
        screen readers, because the "Live Demo" button is the same link.
      */}
      <a
        href={demoUrl}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="group border-border order-1 block overflow-hidden rounded-xl border md:order-2"
      >
        <img
          src={img}
          alt=""
          width={800}
          height={600}
          loading="lazy"
          className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </a>
    </article>
  );
}
