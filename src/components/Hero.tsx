import { ButtonLink } from "./ButtonLink";

export function Hero() {
  return (
    <section id="hero" className="py-20 md:py-28">
      <div className="content">
        <p className="text-accent mb-4 text-sm font-medium">
          Junior Frontend Developer
        </p>
        <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
          Hi, I'm Iryna Udalova.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed text-pretty">
          I'm motivated by building structured projects with React and
          TypeScript that are useful and meaningful, even if they are small.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink variant="primary" href="#projects">
            View projects
          </ButtonLink>
          <ButtonLink variant="secondary" href="#contact">
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
