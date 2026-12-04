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
        <p className="text-muted-foreground leading-relaxed text-pretty">
          I've moved from technical drawings to illustrations to code. Each step
          was about making something clear for the person on the other side.
        </p>
        <p className="text-muted-foreground mt-4 leading-relaxed text-pretty">
          When I build something, I start by understanding how it should work
          for the user, then I structure the code around that. I also write
          automated tests with Playwright, which helps me think about quality
          early.
        </p>
        <p className="text-muted-foreground mt-4 leading-relaxed text-pretty">
          I'm based in Valencia, Spain, and I'm improving my Spanish alongside
          my code. I'm looking for my first role in a team, where I can
          contribute to a real product and learn from people with more
          experience.
        </p>
      </div>
    </section>
  );
}
