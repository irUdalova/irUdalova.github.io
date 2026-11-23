import { ButtonLink } from "./ButtonLink";

export function Hero() {
  return (
    <section id="hero" className="py-20 md:py-28">
      <div className="content">
        <p className="text-accent mb-4 text-sm font-medium">
          Junior Frontend Developer
        </p>
        <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
          Hi, I&apos;m Iryna Udalova. <br />I build clean, accessible web
          interfaces.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed text-pretty">
          I focus on writing readable, maintainable code with React and
          TypeScript. I care about the small details that make a product feel
          fast, usable, and reliable. Currently looking for my next frontend
          role.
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
