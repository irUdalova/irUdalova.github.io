export function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2
        id="about-heading"
        className="text-3xl font-semibold tracking-tight md:text-4xl"
      >
        About me
      </h2>

      <div className="mt-10">
        {/* DRAFT: rewrite in your own words, keep only what is true */}
        <p className="text-muted-foreground leading-relaxed text-pretty">
          I&apos;m a junior frontend developer focused on React and TypeScript.
          I enjoy turning designs into accessible, responsive interfaces and
          keeping components simple and maintainable.
        </p>
        <p className="text-muted-foreground mt-4 leading-relaxed text-pretty">
          Before coding I worked as an illustrator and graphic designer, so I
          notice visual details. I also write automated tests with Playwright
          and pytest, which helps me think about quality early. I&apos;m looking
          for a team where I can grow and contribute.
        </p>
      </div>
    </section>
  );
}
