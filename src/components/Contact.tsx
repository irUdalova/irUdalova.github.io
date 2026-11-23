import type { ComponentType, SVGProps } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../lib/icons";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

// TODO: replace the email and LinkedIn placeholders with real ones
const contacts: ContactLink[] = [
  {
    label: "Email",
    value: "hello@example.com",
    href: "mailto:hello@example.com",
    Icon: MailIcon,
  },
  {
    label: "GitHub",
    value: "github.com/irUdalova",
    href: "https://github.com/irUdalova",
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/username",
    href: "https://www.linkedin.com/in/username",
    Icon: LinkedInIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2
        id="contact-heading"
        className="text-3xl font-semibold tracking-tight md:text-4xl"
      >
        Contact me
      </h2>
      <div className="border-border bg-secondary mt-10 rounded-xl border p-4 md:p-8">
        <ul className="flex flex-col gap-6">
          {contacts.map(({ label, value, href, Icon }) => {
            const isExternal = href.startsWith("http");
            return (
              <li key={label}>
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  className="group flex items-center gap-4"
                >
                  <Icon className="size-5 shrink-0" />
                  <span className="min-w-0">
                    <span className="text-muted-foreground block text-xs">
                      {label}
                    </span>
                    <span className="group-hover:text-accent block break-all transition-colors">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
