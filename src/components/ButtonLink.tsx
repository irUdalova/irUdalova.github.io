import type { ComponentProps } from "react";
import { buttonStyles, type ButtonVariant } from "../lib/buttonStyles";

export interface ButtonLinkProps extends ComponentProps<"a"> {
  href: string;
  variant?: ButtonVariant;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return <a className={buttonStyles(variant, className)} {...props} />;
}
