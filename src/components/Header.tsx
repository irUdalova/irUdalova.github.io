import { useState } from "react";
import { cn } from "../lib/utils";
import { CloseIcon, LogoIcon, MenuIcon } from "../lib/icons";
import { Button } from "./Button";

const navigation = [
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-border bg-background/80 sticky top-0 z-10 border-b backdrop-blur">
      <div className="content flex flex-wrap items-center justify-between py-4">
        <a
          href="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          {/* Decorative (aria-hidden by default): the name next to it is the link text */}
          <LogoIcon className="h-6 w-3.5" />
          <span>Iryna Udalova</span>
        </a>

        <Button
          variant="secondary"
          className="size-10 p-0 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <CloseIcon className="size-6" />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </Button>

        {/* One list for both layouts: CSS decides how it looks, the toggle only shows/hides it on mobile */}
        <nav
          id="main-navigation"
          aria-label="Main"
          className={cn(
            "w-full md:block md:w-auto",
            isMenuOpen ? "block" : "hidden",
          )}
        >
          <ul className="text-muted-foreground flex flex-col gap-4 pt-4 text-sm font-medium md:flex-row md:gap-6 md:pt-0">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
