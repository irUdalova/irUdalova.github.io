import { ButtonLink } from "./ButtonLink";

export function Hero() {
  return (
    <>
      <h1 className="mb-6 text-4xl font-bold text-balance">Portfolio</h1>
      <ButtonLink variant="primary" href="#projects">
        View projects
      </ButtonLink>
      <ButtonLink variant="secondary" href="https://www.wikipedia.org/">
        Download CV
      </ButtonLink>
    </>
  );
}
